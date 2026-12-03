import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActorTokensKey() {
  return ['actor_tokens'] as const
}

export function getAdminPortalLinkTokensKey() {
  return ['admin_portal_link_tokens'] as const
}

export function getAllowlistIdentifiersKey() {
  return ['allowlist_identifiers'] as const
}

export function getApiKeysKey() {
  return ['api_keys'] as const
}

export function getBetaFeaturesKey() {
  return ['beta_features'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getBlocklistIdentifiersKey() {
  return ['blocklist_identifiers'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getEmailAddressesKey() {
  return ['email_addresses'] as const
}

export function getEnterpriseConnectionsKey() {
  return ['enterprise_connections'] as const
}

export function getInstanceKey() {
  return ['instance'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getJwksKey() {
  return ['jwks'] as const
}

export function getJwtTemplatesKey() {
  return ['jwt_templates'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getM2mTokensKey() {
  return ['m2m_tokens'] as const
}

export function getMachinesKey() {
  return ['machines'] as const
}

export function getOauthApplicationsKey() {
  return ['oauth_applications'] as const
}

export function getOrganizationDomainsKey() {
  return ['organization_domains'] as const
}

export function getOrganizationInvitationsKey() {
  return ['organization_invitations'] as const
}

export function getOrganizationMembershipsKey() {
  return ['organization_memberships'] as const
}

export function getOrganizationPermissionsKey() {
  return ['organization_permissions'] as const
}

export function getOrganizationRolesKey() {
  return ['organization_roles'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPhoneNumbersKey() {
  return ['phone_numbers'] as const
}

export function getProxyChecksKey() {
  return ['proxy_checks'] as const
}

export function getPublicKey() {
  return ['public'] as const
}

export function getRedirectUrlsKey() {
  return ['redirect_urls'] as const
}

export function getRoleSetsKey() {
  return ['role_sets'] as const
}

export function getSamlConnectionsKey() {
  return ['saml_connections'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getSignInTokensKey() {
  return ['sign_in_tokens'] as const
}

export function getSignUpsKey() {
  return ['sign_ups'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getTestingTokensKey() {
  return ['testing_tokens'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWaitlistEntriesKey() {
  return ['waitlist_entries'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetPublicInterstitialKey(
  options?: Parameters<typeof client.public.interstitial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/interstitial', keyArgs] as const
}

export function useGetPublicInterstitial<
  TError = Exclude<Awaited<ReturnType<typeof client.public.interstitial.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.interstitial.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.interstitial.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicInterstitialKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.interstitial.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.interstitial.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicInterstitial<
  TError = Exclude<Awaited<ReturnType<typeof client.public.interstitial.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.interstitial.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.interstitial.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicInterstitialKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.interstitial.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.interstitial.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJwksKey() {
  return ['jwks', '/jwks'] as const
}

export function useGetJwks<
  TError = Exclude<Awaited<ReturnType<typeof client.jwks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jwks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetJwksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJwks<
  TError = Exclude<Awaited<ReturnType<typeof client.jwks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jwks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetJwksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClientsKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients', keyArgs] as const
}

export function useGetClients<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClients<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClientsVerifyKey() {
  return ['clients', '/clients/verify', 'POST'] as const
}

export function usePostClientsVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.clients.verify.post>[0]
      options?: Parameters<typeof client.clients.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClientsVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.clients.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.clients.verify.post>[0]
        options?: Parameters<typeof client.clients.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.clients.verify.post>[0]
            options?: Parameters<typeof client.clients.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClientsClientIdKey(params: Parameters<typeof client.clients>[0]) {
  return ['clients', '/clients/{client_id}', params] as const
}

export function useGetClientsClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientsClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClientsClientIdRevokeKey() {
  return ['clients', '/clients/{client_id}/revoke', 'POST'] as const
}

export function usePostClientsClientIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClientsClientIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailAddressesKey() {
  return ['email_addresses', '/email_addresses', 'POST'] as const
}

export function usePostEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email_addresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email_addresses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email_addresses.post>[0]
      options?: Parameters<typeof client.email_addresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email_addresses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email_addresses.post>[0]
        options?: Parameters<typeof client.email_addresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email_addresses.post>[0]
            options?: Parameters<typeof client.email_addresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email_addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailAddressesEmailAddressIdKey(
  params: Parameters<typeof client.email_addresses>[0],
) {
  return ['email_addresses', '/email_addresses/{email_address_id}', params] as const
}

export function useGetEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email_addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailAddressesEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email_addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailAddressesEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEmailAddressesEmailAddressIdKey() {
  return ['email_addresses', '/email_addresses/{email_address_id}', 'DELETE'] as const
}

export function useDeleteEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEmailAddressesEmailAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email_addresses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEmailAddressesEmailAddressIdKey() {
  return ['email_addresses', '/email_addresses/{email_address_id}', 'PATCH'] as const
}

export function usePatchEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.email_addresses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.email_addresses>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEmailAddressesEmailAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.email_addresses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.email_addresses>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.email_addresses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.email_addresses>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email_addresses(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailAddressesEmailAddressIdPrepareVerificationKey() {
  return [
    'email_addresses',
    '/email_addresses/{email_address_id}/prepare_verification',
    'POST',
  ] as const
}

export function usePostEmailAddressesEmailAddressIdPrepareVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.email_addresses>['prepare_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.email_addresses>['prepare_verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailAddressesEmailAddressIdPrepareVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.email_addresses>['prepare_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.email_addresses>['prepare_verification']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.email_addresses>['prepare_verification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.email_addresses>['prepare_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .email_addresses(params)
          .prepare_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailAddressesEmailAddressIdAttemptVerificationKey() {
  return [
    'email_addresses',
    '/email_addresses/{email_address_id}/attempt_verification',
    'POST',
  ] as const
}

export function usePostEmailAddressesEmailAddressIdAttemptVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.email_addresses>['attempt_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.email_addresses>['attempt_verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailAddressesEmailAddressIdAttemptVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.email_addresses>['attempt_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.email_addresses>['attempt_verification']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.email_addresses>['attempt_verification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.email_addresses>['attempt_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .email_addresses(params)
          .attempt_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdEmailAddressKey() {
  return ['users', '/users/{user_id}/email_address', 'PUT'] as const
}

export function usePutUsersUserIdEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email_address']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email_address']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email_address']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email_address']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['email_address']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email_address']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).email_address.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersKey() {
  return ['phone_numbers', '/phone_numbers', 'POST'] as const
}

export function usePostPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_numbers.post>[0]
        options?: Parameters<typeof client.phone_numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone_numbers.post>[0]
            options?: Parameters<typeof client.phone_numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersPhoneNumberIdKey(
  params: Parameters<typeof client.phone_numbers>[0],
) {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', params] as const
}

export function useGetPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneNumbersPhoneNumberIdKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', 'DELETE'] as const
}

export function useDeletePhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneNumbersPhoneNumberIdKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', 'PATCH'] as const
}

export function usePatchPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersPhoneNumberIdPrepareVerificationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}/prepare_verification', 'POST'] as const
}

export function usePostPhoneNumbersPhoneNumberIdPrepareVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersPhoneNumberIdPrepareVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .phone_numbers(params)
          .prepare_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersPhoneNumberIdAttemptVerificationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}/attempt_verification', 'POST'] as const
}

export function usePostPhoneNumbersPhoneNumberIdAttemptVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersPhoneNumberIdAttemptVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .phone_numbers(params)
          .attempt_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdPhoneNumberKey() {
  return ['users', '/users/{user_id}/phone_number', 'PUT'] as const
}

export function usePutUsersUserIdPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdPhoneNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).phone_number.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionsKey(options?: Parameters<typeof client.sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions', keyArgs] as const
}

export function useGetSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSessionsKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sessions.post>[0]
        options?: Parameters<typeof client.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionsSessionIdKey(params: Parameters<typeof client.sessions>[0]) {
  return ['sessions', '/sessions/{session_id}', params] as const
}

export function useGetSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSessionsSessionIdKey() {
  return ['sessions', '/sessions/{session_id}', 'PATCH'] as const
}

export function usePatchSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdRefreshKey() {
  return ['sessions', '/sessions/{session_id}/refresh', 'POST'] as const
}

export function usePostSessionsSessionIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions(params).refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionsSessionIdReverificationsReverificationIdKey(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['reverifications']>[0],
) {
  return [
    'sessions',
    '/sessions/{session_id}/reverifications/{reverification_id}',
    params,
    params2,
  ] as const
}

export function useGetSessionsSessionIdReverificationsReverificationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['reverifications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdReverificationsReverificationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sessions(params)
          .reverifications(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessionsSessionIdReverificationsReverificationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['reverifications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdReverificationsReverificationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sessions(params)
          .reverifications(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSessionsSessionIdRevokeKey() {
  return ['sessions', '/sessions/{session_id}/revoke', 'POST'] as const
}

export function usePostSessionsSessionIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdTokensKey() {
  return ['sessions', '/sessions/{session_id}/tokens', 'POST'] as const
}

export function usePostSessionsSessionIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions(params).tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdTokensTemplateNameKey() {
  return ['sessions', '/sessions/{session_id}/tokens/{template_name}', 'POST'] as const
}

export function usePostSessionsSessionIdTokensTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdTokensTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sessions(params)
          .tokens(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesTemplateTypeKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{template_type}', params, keyArgs] as const
}

export function useGetTemplatesTemplateType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesTemplateTypeSlugKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return ['templates', '/templates/{template_type}/{slug}', params, params2] as const
}

export function useGetTemplatesTemplateTypeSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateTypeSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateTypeSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateTypeSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTemplatesTemplateTypeSlugKey() {
  return ['templates', '/templates/{template_type}/{slug}', 'PUT'] as const
}

export function usePutTemplatesTemplateTypeSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTemplatesTemplateTypeSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateTypeSlugRevertKey() {
  return ['templates', '/templates/{template_type}/{slug}/revert', 'POST'] as const
}

export function usePostTemplatesTemplateTypeSlugRevert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateTypeSlugRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>>['revert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)(params2)
          .revert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateTypeSlugPreviewKey() {
  return ['templates', '/templates/{template_type}/{slug}/preview', 'POST'] as const
}

export function usePostTemplatesTemplateTypeSlugPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateTypeSlugPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>>['preview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)(params2)
          .preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateTypeSlugToggleDeliveryKey() {
  return ['templates', '/templates/{template_type}/{slug}/toggle_delivery', 'POST'] as const
}

export function usePostTemplatesTemplateTypeSlugToggleDelivery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateTypeSlugToggleDeliveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)(params2)
          .toggle_delivery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersCountKey(options?: Parameters<typeof client.users.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/count', keyArgs] as const
}

export function useGetUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.users.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.users.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'PATCH'] as const
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdBanKey() {
  return ['users', '/users/{user_id}/ban', 'POST'] as const
}

export function usePostUsersUserIdBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['ban']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['ban']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdBanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['ban']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['ban']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['ban']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['ban']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).ban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdUnbanKey() {
  return ['users', '/users/{user_id}/unban', 'POST'] as const
}

export function usePostUsersUserIdUnban<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['unban']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['unban']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdUnbanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['unban']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['unban']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['unban']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['unban']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).unban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersBanKey() {
  return ['users', '/users/ban', 'POST'] as const
}

export function usePostUsersBan<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ban.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.ban.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.ban.post>[0]
      options?: Parameters<typeof client.users.ban.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersBanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.ban.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.ban.post>[0]
        options?: Parameters<typeof client.users.ban.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.ban.post>[0]
            options?: Parameters<typeof client.users.ban.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.ban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUnbanKey() {
  return ['users', '/users/unban', 'POST'] as const
}

export function usePostUsersUnban<
  TError = Exclude<Awaited<ReturnType<typeof client.users.unban.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.unban.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.unban.post>[0]
      options?: Parameters<typeof client.users.unban.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUnbanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.unban.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.unban.post>[0]
        options?: Parameters<typeof client.users.unban.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.unban.post>[0]
            options?: Parameters<typeof client.users.unban.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.unban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdLockKey() {
  return ['users', '/users/{user_id}/lock', 'POST'] as const
}

export function usePostUsersUserIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['lock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['lock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['lock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['lock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).lock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdUnlockKey() {
  return ['users', '/users/{user_id}/unlock', 'POST'] as const
}

export function usePostUsersUserIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdMergeKey() {
  return ['users', '/users/{user_id}/merge', 'POST'] as const
}

export function usePostUsersUserIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['merge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['merge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['merge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['merge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdProfileImageKey() {
  return ['users', '/users/{user_id}/profile_image', 'POST'] as const
}

export function usePostUsersUserIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdProfileImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).profile_image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdProfileImageKey() {
  return ['users', '/users/{user_id}/profile_image', 'DELETE'] as const
}

export function useDeleteUsersUserIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdProfileImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .profile_image.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdMetadataKey() {
  return ['users', '/users/{user_id}/metadata', 'PUT'] as const
}

export function usePutUsersUserIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['metadata']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['metadata']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['metadata']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['metadata']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['metadata']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['metadata']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).metadata.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdMetadataKey() {
  return ['users', '/users/{user_id}/metadata', 'PATCH'] as const
}

export function usePatchUsersUserIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdBillingSubscriptionKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_id}/billing/subscription', params] as const
}

export function useGetUsersUserIdBillingSubscription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['billing']['subscription']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdBillingSubscriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdBillingSubscription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['billing']['subscription']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdBillingSubscriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdBillingCreditsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/billing/credits', params] as const
}

export function useGetUsersUserIdBillingCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdBillingCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).billing.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdBillingCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdBillingCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).billing.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdBillingCreditsKey() {
  return ['users', '/users/{user_id}/billing/credits', 'POST'] as const
}

export function usePostUsersUserIdBillingCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdBillingCreditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .billing.credits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdOauthAccessTokensProviderKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['oauth_access_tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{user_id}/oauth_access_tokens/{provider}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUsersUserIdOauthAccessTokensProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['oauth_access_tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOauthAccessTokensProviderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .oauth_access_tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdOauthAccessTokensProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['oauth_access_tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOauthAccessTokensProviderKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .oauth_access_tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdOrganizationMembershipsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/organization_memberships', params, keyArgs] as const
}

export function useGetUsersUserIdOrganizationMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrganizationMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .organization_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdOrganizationMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrganizationMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .organization_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdOrganizationInvitationsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/organization_invitations', params, keyArgs] as const
}

export function useGetUsersUserIdOrganizationInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrganizationInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .organization_invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdOrganizationInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrganizationInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .organization_invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdRemovePasswordKey() {
  return ['users', '/users/{user_id}/remove_password', 'POST'] as const
}

export function usePostUsersUserIdRemovePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdRemovePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .remove_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdVerifyPasswordKey() {
  return ['users', '/users/{user_id}/verify_password', 'POST'] as const
}

export function usePostUsersUserIdVerifyPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdVerifyPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .verify_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdVerifyTotpKey() {
  return ['users', '/users/{user_id}/verify_totp', 'POST'] as const
}

export function usePostUsersUserIdVerifyTotp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdVerifyTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).verify_totp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdMfaKey() {
  return ['users', '/users/{user_id}/mfa', 'DELETE'] as const
}

export function useDeleteUsersUserIdMfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdMfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).mfa.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdBackupCodeKey() {
  return ['users', '/users/{user_id}/backup_code', 'DELETE'] as const
}

export function useDeleteUsersUserIdBackupCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdBackupCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).backup_code.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdPasskeysPasskeyIdentificationIdKey() {
  return ['users', '/users/{user_id}/passkeys/{passkey_identification_id}', 'DELETE'] as const
}

export function useDeleteUsersUserIdPasskeysPasskeyIdentificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['passkeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdPasskeysPasskeyIdentificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .passkeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTrustedDevicesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/trusted_devices', params] as const
}

export function useGetUsersUserIdTrustedDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['trusted_devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTrustedDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).trusted_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdTrustedDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['trusted_devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTrustedDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).trusted_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdKey() {
  return ['users', '/users/{user_id}/trusted_devices/{trusted_device_id}', 'DELETE'] as const
}

export function useDeleteUsersUserIdTrustedDevicesTrustedDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['trusted_devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .trusted_devices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdKey() {
  return [
    'users',
    '/users/{user_id}/web3_wallets/{web3_wallet_identification_id}',
    'DELETE',
  ] as const
}

export function useDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['web3_wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .web3_wallets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdTotpKey() {
  return ['users', '/users/{user_id}/totp', 'DELETE'] as const
}

export function useDeleteUsersUserIdTotp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).totp.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdExternalAccountsExternalAccountIdKey() {
  return ['users', '/users/{user_id}/external_accounts/{external_account_id}', 'DELETE'] as const
}

export function useDeleteUsersUserIdExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['external_accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdExternalAccountsExternalAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .external_accounts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvitationsKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function useGetInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvitationsKey() {
  return ['invitations', '/invitations', 'POST'] as const
}

export function usePostInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitations.post>[0]
      options?: Parameters<typeof client.invitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitations.post>[0]
        options?: Parameters<typeof client.invitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitations.post>[0]
            options?: Parameters<typeof client.invitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationsBulkKey() {
  return ['invitations', '/invitations/bulk', 'POST'] as const
}

export function usePostInvitationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitations.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitations.bulk.post>[0]
      options?: Parameters<typeof client.invitations.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitations.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitations.bulk.post>[0]
        options?: Parameters<typeof client.invitations.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitations.bulk.post>[0]
            options?: Parameters<typeof client.invitations.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitations.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInvitationsInvitationIdKey() {
  return ['invitations', '/invitations/{invitation_id}', 'DELETE'] as const
}

export function useDeleteInvitationsInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInvitationsInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationsInvitationIdRevokeKey() {
  return ['invitations', '/invitations/{invitation_id}/revoke', 'POST'] as const
}

export function usePostInvitationsInvitationIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationsInvitationIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitations(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationInvitationsKey(
  options?: Parameters<typeof client.organization_invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_invitations', '/organization_invitations', keyArgs] as const
}

export function useGetOrganizationInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organization_invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organization_invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAllowlistIdentifiersKey(
  options?: Parameters<typeof client.allowlist_identifiers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allowlist_identifiers', '/allowlist_identifiers', keyArgs] as const
}

export function useGetAllowlistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.allowlist_identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllowlistIdentifiersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allowlist_identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAllowlistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.allowlist_identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllowlistIdentifiersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allowlist_identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAllowlistIdentifiersKey() {
  return ['allowlist_identifiers', '/allowlist_identifiers', 'POST'] as const
}

export function usePostAllowlistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlist_identifiers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.allowlist_identifiers.post>[0]
      options?: Parameters<typeof client.allowlist_identifiers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAllowlistIdentifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.allowlist_identifiers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.allowlist_identifiers.post>[0]
        options?: Parameters<typeof client.allowlist_identifiers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.allowlist_identifiers.post>[0]
            options?: Parameters<typeof client.allowlist_identifiers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.allowlist_identifiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAllowlistIdentifiersIdentifierIdKey() {
  return ['allowlist_identifiers', '/allowlist_identifiers/{identifier_id}', 'DELETE'] as const
}

export function useDeleteAllowlistIdentifiersIdentifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allowlist_identifiers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAllowlistIdentifiersIdentifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .allowlist_identifiers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlocklistIdentifiersKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers'] as const
}

export function useGetBlocklistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.blocklist_identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlocklistIdentifiersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blocklist_identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlocklistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.blocklist_identifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlocklistIdentifiersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.blocklist_identifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBlocklistIdentifiersKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers', 'POST'] as const
}

export function usePostBlocklistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.blocklist_identifiers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.blocklist_identifiers.post>[0]
      options?: Parameters<typeof client.blocklist_identifiers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBlocklistIdentifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.blocklist_identifiers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.blocklist_identifiers.post>[0]
        options?: Parameters<typeof client.blocklist_identifiers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.blocklist_identifiers.post>[0]
            options?: Parameters<typeof client.blocklist_identifiers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.blocklist_identifiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBlocklistIdentifiersIdentifierIdKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers/{identifier_id}', 'DELETE'] as const
}

export function useDeleteBlocklistIdentifiersIdentifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocklist_identifiers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBlocklistIdentifiersIdentifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .blocklist_identifiers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBetaFeaturesInstanceSettingsKey() {
  return ['beta_features', '/beta_features/instance_settings', 'PATCH'] as const
}

export function usePatchBetaFeaturesInstanceSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta_features.instance_settings.patch>[0]
      options?: Parameters<typeof client.beta_features.instance_settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBetaFeaturesInstanceSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta_features.instance_settings.patch>[0]
        options?: Parameters<typeof client.beta_features.instance_settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta_features.instance_settings.patch>[0]
            options?: Parameters<typeof client.beta_features.instance_settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta_features.instance_settings.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBetaFeaturesDomainKey() {
  return ['beta_features', '/beta_features/domain', 'PUT'] as const
}

export function usePutBetaFeaturesDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.beta_features.domain.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.beta_features.domain.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.beta_features.domain.put>[0]
      options?: Parameters<typeof client.beta_features.domain.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBetaFeaturesDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.beta_features.domain.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.beta_features.domain.put>[0]
        options?: Parameters<typeof client.beta_features.domain.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.beta_features.domain.put>[0]
            options?: Parameters<typeof client.beta_features.domain.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.beta_features.domain.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActorTokensKey() {
  return ['actor_tokens', '/actor_tokens', 'POST'] as const
}

export function usePostActorTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.actor_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.actor_tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actor_tokens.post>[0]
      options?: Parameters<typeof client.actor_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActorTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.actor_tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actor_tokens.post>[0]
        options?: Parameters<typeof client.actor_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actor_tokens.post>[0]
            options?: Parameters<typeof client.actor_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.actor_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActorTokensActorTokenIdRevokeKey() {
  return ['actor_tokens', '/actor_tokens/{actor_token_id}/revoke', 'POST'] as const
}

export function usePostActorTokensActorTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actor_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActorTokensActorTokenIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actor_tokens(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsKey() {
  return ['domains', '/domains'] as const
}

export function useGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomainsKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function usePostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.domains.post>[0]
        options?: Parameters<typeof client.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDomainsDomainIdKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function useDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDomainsDomainIdKey() {
  return ['domains', '/domains/{domain_id}', 'PATCH'] as const
}

export function usePatchDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceKey() {
  return ['instance', '/instance'] as const
}

export function useGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchInstanceKey() {
  return ['instance', '/instance', 'PATCH'] as const
}

export function usePatchInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.patch>[0]
      options?: Parameters<typeof client.instance.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.instance.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.patch>[0]
        options?: Parameters<typeof client.instance.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.patch>[0]
            options?: Parameters<typeof client.instance.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchInstanceRestrictionsKey() {
  return ['instance', '/instance/restrictions', 'PATCH'] as const
}

export function usePatchInstanceRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.restrictions.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.restrictions.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.restrictions.patch>[0]
      options?: Parameters<typeof client.instance.restrictions.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceRestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.instance.restrictions.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.restrictions.patch>[0]
        options?: Parameters<typeof client.instance.restrictions.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.restrictions.patch>[0]
            options?: Parameters<typeof client.instance.restrictions.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.restrictions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceProtectKey() {
  return ['instance', '/instance/protect'] as const
}

export function useGetInstanceProtect<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.protect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceProtectKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.protect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceProtect<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.protect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInstanceProtectKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.protect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchInstanceProtectKey() {
  return ['instance', '/instance/protect', 'PATCH'] as const
}

export function usePatchInstanceProtect<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.protect.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.protect.patch>[0]
      options?: Parameters<typeof client.instance.protect.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceProtectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.instance.protect.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.protect.patch>[0]
        options?: Parameters<typeof client.instance.protect.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.protect.patch>[0]
            options?: Parameters<typeof client.instance.protect.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.protect.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceCommunicationKey() {
  return ['instance', '/instance/communication'] as const
}

export function useGetInstanceCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.communication.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.communication.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceCommunicationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.instance.communication.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.communication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.communication.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.communication.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceCommunicationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.instance.communication.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.communication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchInstanceCommunicationKey() {
  return ['instance', '/instance/communication', 'PATCH'] as const
}

export function usePatchInstanceCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.communication.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.communication.patch>[0]
      options?: Parameters<typeof client.instance.communication.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceCommunicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.instance.communication.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.communication.patch>[0]
        options?: Parameters<typeof client.instance.communication.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.communication.patch>[0]
            options?: Parameters<typeof client.instance.communication.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.communication.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceOauthApplicationSettingsKey() {
  return ['instance', '/instance/oauth_application_settings'] as const
}

export function useGetInstanceOauthApplicationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.oauth_application_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceOauthApplicationSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.oauth_application_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceOauthApplicationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.oauth_application_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceOauthApplicationSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.oauth_application_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchInstanceOauthApplicationSettingsKey() {
  return ['instance', '/instance/oauth_application_settings', 'PATCH'] as const
}

export function usePatchInstanceOauthApplicationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.oauth_application_settings.patch>[0]
      options?: Parameters<typeof client.instance.oauth_application_settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceOauthApplicationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.oauth_application_settings.patch>[0]
        options?: Parameters<typeof client.instance.oauth_application_settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.oauth_application_settings.patch>[0]
            options?: Parameters<typeof client.instance.oauth_application_settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.oauth_application_settings.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstanceChangeDomainKey() {
  return ['instance', '/instance/change_domain', 'POST'] as const
}

export function usePostInstanceChangeDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.change_domain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.change_domain.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.change_domain.post>[0]
      options?: Parameters<typeof client.instance.change_domain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceChangeDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.instance.change_domain.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.change_domain.post>[0]
        options?: Parameters<typeof client.instance.change_domain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.change_domain.post>[0]
            options?: Parameters<typeof client.instance.change_domain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.change_domain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceOrganizationSettingsKey() {
  return ['instance', '/instance/organization_settings'] as const
}

export function useGetInstanceOrganizationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.organization_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceOrganizationSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.organization_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceOrganizationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.organization_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceOrganizationSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.organization_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchInstanceOrganizationSettingsKey() {
  return ['instance', '/instance/organization_settings', 'PATCH'] as const
}

export function usePatchInstanceOrganizationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.instance.organization_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.organization_settings.patch>[0]
      options?: Parameters<typeof client.instance.organization_settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInstanceOrganizationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.instance.organization_settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.organization_settings.patch>[0]
        options?: Parameters<typeof client.instance.organization_settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.organization_settings.patch>[0]
            options?: Parameters<typeof client.instance.organization_settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.organization_settings.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksSvixKey() {
  return ['webhooks', '/webhooks/svix', 'POST'] as const
}

export function usePostWebhooksSvix<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.webhooks.svix.post>[0]
      options?: Parameters<typeof client.webhooks.svix.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksSvixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.svix.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.webhooks.svix.post>[0]
        options?: Parameters<typeof client.webhooks.svix.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.webhooks.svix.post>[0]
            options?: Parameters<typeof client.webhooks.svix.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.svix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksSvixKey() {
  return ['webhooks', '/webhooks/svix', 'DELETE'] as const
}

export function useDeleteWebhooksSvix<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.webhooks.svix.delete>[0]
      options?: Parameters<typeof client.webhooks.svix.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksSvixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.svix.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.webhooks.svix.delete>[0]
        options?: Parameters<typeof client.webhooks.svix.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.webhooks.svix.delete>[0]
            options?: Parameters<typeof client.webhooks.svix.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.svix.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksSvixUrlKey() {
  return ['webhooks', '/webhooks/svix_url', 'POST'] as const
}

export function usePostWebhooksSvixUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.webhooks.svix_url.post>[0]
      options?: Parameters<typeof client.webhooks.svix_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksSvixUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.webhooks.svix_url.post>[0]
        options?: Parameters<typeof client.webhooks.svix_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.webhooks.svix_url.post>[0]
            options?: Parameters<typeof client.webhooks.svix_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.svix_url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJwtTemplatesKey(options?: Parameters<typeof client.jwt_templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jwt_templates', '/jwt_templates', keyArgs] as const
}

export function useGetJwtTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jwt_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJwtTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwt_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJwtTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jwt_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJwtTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwt_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostJwtTemplatesKey() {
  return ['jwt_templates', '/jwt_templates', 'POST'] as const
}

export function usePostJwtTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwt_templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.jwt_templates.post>[0]
      options?: Parameters<typeof client.jwt_templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJwtTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.jwt_templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.jwt_templates.post>[0]
        options?: Parameters<typeof client.jwt_templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.jwt_templates.post>[0]
            options?: Parameters<typeof client.jwt_templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.jwt_templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJwtTemplatesTemplateIdKey(
  params: Parameters<typeof client.jwt_templates>[0],
) {
  return ['jwt_templates', '/jwt_templates/{template_id}', params] as const
}

export function useGetJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jwt_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJwtTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwt_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jwt_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJwtTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jwt_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteJwtTemplatesTemplateIdKey() {
  return ['jwt_templates', '/jwt_templates/{template_id}', 'DELETE'] as const
}

export function useDeleteJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteJwtTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jwt_templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchJwtTemplatesTemplateIdKey() {
  return ['jwt_templates', '/jwt_templates/{template_id}', 'PATCH'] as const
}

export function usePatchJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchJwtTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jwt_templates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMachinesKey(options?: Parameters<typeof client.machines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['machines', '/machines', keyArgs] as const
}

export function useGetMachines<
  TError = Exclude<Awaited<ReturnType<typeof client.machines.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.machines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMachines<
  TError = Exclude<Awaited<ReturnType<typeof client.machines.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.machines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMachinesKey() {
  return ['machines', '/machines', 'POST'] as const
}

export function usePostMachines<
  TError = Exclude<Awaited<ReturnType<typeof client.machines.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.machines.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.machines.post>[0]
      options?: Parameters<typeof client.machines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMachinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.machines.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.machines.post>[0]
        options?: Parameters<typeof client.machines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.machines.post>[0]
            options?: Parameters<typeof client.machines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.machines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMachinesMachineIdKey(params: Parameters<typeof client.machines>[0]) {
  return ['machines', '/machines/{machine_id}', params] as const
}

export function useGetMachinesMachineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.machines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesMachineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMachinesMachineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.machines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesMachineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMachinesMachineIdKey() {
  return ['machines', '/machines/{machine_id}', 'DELETE'] as const
}

export function useDeleteMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.machines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMachinesMachineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.machines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.machines>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.machines>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.machines(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMachinesMachineIdKey() {
  return ['machines', '/machines/{machine_id}', 'PATCH'] as const
}

export function usePatchMachinesMachineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMachinesMachineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.machines>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.machines>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.machines(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMachinesMachineIdSecretKeyKey(params: Parameters<typeof client.machines>[0]) {
  return ['machines', '/machines/{machine_id}/secret_key', params] as const
}

export function useGetMachinesMachineIdSecretKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.machines>['secret_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesMachineIdSecretKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines(params).secret_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMachinesMachineIdSecretKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.machines>['secret_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMachinesMachineIdSecretKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.machines(params).secret_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMachinesMachineIdSecretKeyRotateKey() {
  return ['machines', '/machines/{machine_id}/secret_key/rotate', 'POST'] as const
}

export function usePostMachinesMachineIdSecretKeyRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMachinesMachineIdSecretKeyRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.machines>['secret_key']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .machines(params)
          .secret_key.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMachinesMachineIdScopesKey() {
  return ['machines', '/machines/{machine_id}/scopes', 'POST'] as const
}

export function usePostMachinesMachineIdScopes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMachinesMachineIdScopesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.machines(params).scopes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMachinesMachineIdScopesOtherMachineIdKey() {
  return ['machines', '/machines/{machine_id}/scopes/{other_machine_id}', 'DELETE'] as const
}

export function useDeleteMachinesMachineIdScopesOtherMachineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  params2: Parameters<ReturnType<typeof client.machines>['scopes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMachinesMachineIdScopesOtherMachineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .machines(params)
          .scopes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsKey(options?: Parameters<typeof client.organizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations', keyArgs] as const
}

export function useGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options?: Parameters<typeof client.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.post>[0]
        options?: Parameters<typeof client.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.post>[0]
            options?: Parameters<typeof client.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdKey() {
  return ['organizations', '/organizations/{organization_id}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdKey() {
  return ['organizations', '/organizations/{organization_id}', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdMetadataKey() {
  return ['organizations', '/organizations/{organization_id}/metadata', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .metadata.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdMetadataKey() {
  return ['organizations', '/organizations/{organization_id}/metadata', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdLogoKey() {
  return ['organizations', '/organizations/{organization_id}/logo', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).logo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdLogoKey() {
  return ['organizations', '/organizations/{organization_id}/logo', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .logo.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdBillingSubscriptionKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id}/billing/subscription', params] as const
}

export function useGetOrganizationsOrganizationIdBillingSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['billing']['subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdBillingSubscriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdBillingSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['billing']['subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdBillingSubscriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdBillingCreditsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id}/billing/credits', params] as const
}

export function useGetOrganizationsOrganizationIdBillingCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdBillingCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .billing.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdBillingCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdBillingCreditsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .billing.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdBillingCreditsKey() {
  return ['organizations', '/organizations/{organization_id}/billing/credits', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdBillingCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['billing']['credits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdBillingCreditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['billing']['credits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.organizations>['billing']['credits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['billing']['credits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .billing.credits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInvitationsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/invitations', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInvitationsKey() {
  return ['organizations', '/organizations/{organization_id}/invitations', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInvitationsBulkKey() {
  return ['organizations', '/organizations/{organization_id}/invitations/bulk', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdInvitationsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['invitations']['bulk']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInvitationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['invitations']['bulk']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.organizations>['invitations']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['invitations']['bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInvitationsPendingKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization_id}/invitations/pending',
    params,
    keyArgs,
  ] as const
}

export function useGetOrganizationsOrganizationIdInvitationsPending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['invitations']['pending']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsPendingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .invitations.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInvitationsPending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['invitations']['pending']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsPendingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .invitations.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInvitationsInvitationIdKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
) {
  return [
    'organizations',
    '/organizations/{organization_id}/invitations/{invitation_id}',
    params,
    params2,
  ] as const
}

export function useGetOrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .invitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .invitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/invitations/{invitation_id}/revoke',
    'POST',
  ] as const
}

export function usePostOrganizationsOrganizationIdInvitationsInvitationIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations(params2)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationRolesKey(
  options?: Parameters<typeof client.organization_roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_roles', '/organization_roles', keyArgs] as const
}

export function useGetOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationRolesKey() {
  return ['organization_roles', '/organization_roles', 'POST'] as const
}

export function usePostOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization_roles.post>[0]
      options?: Parameters<typeof client.organization_roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organization_roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization_roles.post>[0]
        options?: Parameters<typeof client.organization_roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization_roles.post>[0]
            options?: Parameters<typeof client.organization_roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization_roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationRolesOrganizationRoleIdKey(
  params: Parameters<typeof client.organization_roles>[0],
) {
  return ['organization_roles', '/organization_roles/{organization_role_id}', params] as const
}

export function useGetOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesOrganizationRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesOrganizationRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationRolesOrganizationRoleIdKey() {
  return ['organization_roles', '/organization_roles/{organization_role_id}', 'DELETE'] as const
}

export function useDeleteOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationRolesOrganizationRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization_roles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationRolesOrganizationRoleIdKey() {
  return ['organization_roles', '/organization_roles/{organization_role_id}', 'PATCH'] as const
}

export function usePatchOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization_roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organization_roles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationRolesOrganizationRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization_roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organization_roles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organization_roles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organization_roles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization_roles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdKey() {
  return [
    'organization_roles',
    '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    'POST',
  ] as const
}

export function usePostOrganizationRolesOrganizationRoleIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization_roles(params)
          .permissions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdKey() {
  return [
    'organization_roles',
    '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization_roles(params)
          .permissions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdMembershipsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/memberships', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdMembershipsKey() {
  return ['organizations', '/organizations/{organization_id}/memberships', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdMembershipsUserIdKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationsOrganizationIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdMembershipsUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .memberships(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}',
    'PATCH',
  ] as const
}

export function usePatchOrganizationsOrganizationIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdMembershipsUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .memberships(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}/metadata',
    'PATCH',
  ] as const
}

export function usePatchOrganizationsOrganizationIdMembershipsUserIdMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['memberships']
              >['metadata']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['memberships']
              >['metadata']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .memberships(params2)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdDomainsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/domains', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdDomainsKey() {
  return ['organizations', '/organizations/{organization_id}/domains', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdDomainsDomainIdKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/domains/{domain_id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationsOrganizationIdDomainsDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .domains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdDomainsDomainIdKey() {
  return ['organizations', '/organizations/{organization_id}/domains/{domain_id}', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationIdDomainsDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .domains(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/domains/{domain_id}/verify_ownership',
    'POST',
  ] as const
}

export function usePostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['domains']
            >['verify_ownership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['domains']
            >['verify_ownership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['domains']
              >['verify_ownership']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['domains']
              >['verify_ownership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .domains(params2)
          .verify_ownership.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationDomainsKey(
  options?: Parameters<typeof client.organization_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_domains', '/organization_domains', keyArgs] as const
}

export function useGetOrganizationDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organization_domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organization_domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProxyChecksKey() {
  return ['proxy_checks', '/proxy_checks', 'POST'] as const
}

export function usePostProxyChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy_checks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy_checks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.proxy_checks.post>[0]
      options?: Parameters<typeof client.proxy_checks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProxyChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy_checks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.proxy_checks.post>[0]
        options?: Parameters<typeof client.proxy_checks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.proxy_checks.post>[0]
            options?: Parameters<typeof client.proxy_checks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy_checks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRedirectUrlsKey(options?: Parameters<typeof client.redirect_urls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['redirect_urls', '/redirect_urls', keyArgs] as const
}

export function useGetRedirectUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.redirect_urls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRedirectUrlsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.redirect_urls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRedirectUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.redirect_urls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRedirectUrlsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.redirect_urls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRedirectUrlsKey() {
  return ['redirect_urls', '/redirect_urls', 'POST'] as const
}

export function usePostRedirectUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.redirect_urls.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.redirect_urls.post>[0]
      options?: Parameters<typeof client.redirect_urls.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRedirectUrlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.redirect_urls.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.redirect_urls.post>[0]
        options?: Parameters<typeof client.redirect_urls.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.redirect_urls.post>[0]
            options?: Parameters<typeof client.redirect_urls.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.redirect_urls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRedirectUrlsIdKey(params: Parameters<typeof client.redirect_urls>[0]) {
  return ['redirect_urls', '/redirect_urls/{id}', params] as const
}

export function useGetRedirectUrlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.redirect_urls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRedirectUrlsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.redirect_urls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRedirectUrlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.redirect_urls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRedirectUrlsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.redirect_urls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRedirectUrlsIdKey() {
  return ['redirect_urls', '/redirect_urls/{id}', 'DELETE'] as const
}

export function useDeleteRedirectUrlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRedirectUrlsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.redirect_urls(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignInTokensKey() {
  return ['sign_in_tokens', '/sign_in_tokens', 'POST'] as const
}

export function usePostSignInTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_in_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sign_in_tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sign_in_tokens.post>[0]
      options?: Parameters<typeof client.sign_in_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignInTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sign_in_tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sign_in_tokens.post>[0]
        options?: Parameters<typeof client.sign_in_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sign_in_tokens.post>[0]
            options?: Parameters<typeof client.sign_in_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sign_in_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignInTokensSignInTokenIdRevokeKey() {
  return ['sign_in_tokens', '/sign_in_tokens/{sign_in_token_id}/revoke', 'POST'] as const
}

export function usePostSignInTokensSignInTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sign_in_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignInTokensSignInTokenIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sign_in_tokens(params)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSignUpsIdKey(params: Parameters<typeof client.sign_ups>[0]) {
  return ['sign_ups', '/sign_ups/{id}', params] as const
}

export function useGetSignUpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_ups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSignUpsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_ups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSignUpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sign_ups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSignUpsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sign_ups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSignUpsIdKey() {
  return ['sign_ups', '/sign_ups/{id}', 'PATCH'] as const
}

export function usePatchSignUpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sign_ups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sign_ups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSignUpsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sign_ups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sign_ups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sign_ups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sign_ups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sign_ups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthApplicationsKey(
  options?: Parameters<typeof client.oauth_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth_applications', '/oauth_applications', keyArgs] as const
}

export function useGetOauthApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oauth_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthApplicationsKey() {
  return ['oauth_applications', '/oauth_applications', 'POST'] as const
}

export function usePostOauthApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth_applications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth_applications.post>[0]
      options?: Parameters<typeof client.oauth_applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth_applications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth_applications.post>[0]
        options?: Parameters<typeof client.oauth_applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth_applications.post>[0]
            options?: Parameters<typeof client.oauth_applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth_applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthApplicationsOauthApplicationIdKey(
  params: Parameters<typeof client.oauth_applications>[0],
) {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', params] as const
}

export function useGetOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthApplicationsOauthApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthApplicationsOauthApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOauthApplicationsOauthApplicationIdKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', 'DELETE'] as const
}

export function useDeleteOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOauthApplicationsOauthApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .oauth_applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOauthApplicationsOauthApplicationIdKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', 'PATCH'] as const
}

export function usePatchOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOauthApplicationsOauthApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth_applications(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOauthApplicationsOauthApplicationIdLogoKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}/logo', 'PUT'] as const
}

export function usePutOauthApplicationsOauthApplicationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOauthApplicationsOauthApplicationIdLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[0]
            options?: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .oauth_applications(params)
          .logo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthApplicationsOauthApplicationIdRotateSecretKey() {
  return [
    'oauth_applications',
    '/oauth_applications/{oauth_application_id}/rotate_secret',
    'POST',
  ] as const
}

export function usePostOauthApplicationsOauthApplicationIdRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthApplicationsOauthApplicationIdRotateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .oauth_applications(params)
          .rotate_secret.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthApplicationsOauthApplicationIdRevokeTokenKey() {
  return [
    'oauth_applications',
    '/oauth_applications/{oauth_application_id}/revoke_token',
    'POST',
  ] as const
}

export function usePostOauthApplicationsOauthApplicationIdRevokeToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.oauth_applications>['revoke_token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthApplicationsOauthApplicationIdRevokeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.oauth_applications>['revoke_token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.oauth_applications>['revoke_token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.oauth_applications>['revoke_token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .oauth_applications(params)
          .revoke_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSamlConnectionsKey(
  options?: Parameters<typeof client.saml_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saml_connections', '/saml_connections', keyArgs] as const
}

export function useGetSamlConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saml_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSamlConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saml_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSamlConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saml_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSamlConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saml_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSamlConnectionsKey() {
  return ['saml_connections', '/saml_connections', 'POST'] as const
}

export function usePostSamlConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.saml_connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.saml_connections.post>[0]
      options?: Parameters<typeof client.saml_connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSamlConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.saml_connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.saml_connections.post>[0]
        options?: Parameters<typeof client.saml_connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.saml_connections.post>[0]
            options?: Parameters<typeof client.saml_connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.saml_connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSamlConnectionsSamlConnectionIdKey(
  params: Parameters<typeof client.saml_connections>[0],
) {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', params] as const
}

export function useGetSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.saml_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSamlConnectionsSamlConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saml_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.saml_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSamlConnectionsSamlConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saml_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSamlConnectionsSamlConnectionIdKey() {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', 'DELETE'] as const
}

export function useDeleteSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSamlConnectionsSamlConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.saml_connections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSamlConnectionsSamlConnectionIdKey() {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', 'PATCH'] as const
}

export function usePatchSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.saml_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.saml_connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSamlConnectionsSamlConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.saml_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.saml_connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.saml_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.saml_connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.saml_connections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterpriseConnectionsKey(
  options?: Parameters<typeof client.enterprise_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprise_connections', '/enterprise_connections', keyArgs] as const
}

export function useGetEnterpriseConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.enterprise_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.enterprise_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.enterprise_connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterpriseConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.enterprise_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.enterprise_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.enterprise_connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnterpriseConnectionsKey() {
  return ['enterprise_connections', '/enterprise_connections', 'POST'] as const
}

export function usePostEnterpriseConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enterprise_connections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enterprise_connections.post>[0]
      options?: Parameters<typeof client.enterprise_connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enterprise_connections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enterprise_connections.post>[0]
        options?: Parameters<typeof client.enterprise_connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enterprise_connections.post>[0]
            options?: Parameters<typeof client.enterprise_connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprise_connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterpriseConnectionsEnterpriseConnectionIdKey(
  params: Parameters<typeof client.enterprise_connections>[0],
) {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    params,
  ] as const
}

export function useGetEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsEnterpriseConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsEnterpriseConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enterprise_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEnterpriseConnectionsEnterpriseConnectionIdKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    'DELETE',
  ] as const
}

export function useDeleteEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEnterpriseConnectionsEnterpriseConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprise_connections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEnterpriseConnectionsEnterpriseConnectionIdKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    'PATCH',
  ] as const
}

export function usePatchEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEnterpriseConnectionsEnterpriseConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprise_connections(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnterpriseConnectionsEnterpriseConnectionIdTestRunsKey(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}/test_runs',
    params,
    keyArgs,
  ] as const
}

export function useGetEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsEnterpriseConnectionIdTestRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprise_connections(params)
          .test_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnterpriseConnectionsEnterpriseConnectionIdTestRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enterprise_connections(params)
          .test_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}/test_runs',
    'POST',
  ] as const
}

export function usePostEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.enterprise_connections>['test_runs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.enterprise_connections>['test_runs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.enterprise_connections>['test_runs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.enterprise_connections>['test_runs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .enterprise_connections(params)
          .test_runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestingTokensKey() {
  return ['testing_tokens', '/testing_tokens', 'POST'] as const
}

export function usePostTestingTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.testing_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.testing_tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.testing_tokens.post>[0]
      options?: Parameters<typeof client.testing_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestingTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.testing_tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.testing_tokens.post>[0]
        options?: Parameters<typeof client.testing_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.testing_tokens.post>[0]
            options?: Parameters<typeof client.testing_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.testing_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationMembershipsKey(
  options?: Parameters<typeof client.organization_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_memberships', '/organization_memberships', keyArgs] as const
}

export function useGetOrganizationMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organization_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_memberships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organization_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWaitlistEntriesKey(
  options?: Parameters<typeof client.waitlist_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitlist_entries', '/waitlist_entries', keyArgs] as const
}

export function useGetWaitlistEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.waitlist_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitlistEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitlist_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWaitlistEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.waitlist_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitlistEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitlist_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWaitlistEntriesKey() {
  return ['waitlist_entries', '/waitlist_entries', 'POST'] as const
}

export function usePostWaitlistEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitlist_entries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.waitlist_entries.post>[0]
      options?: Parameters<typeof client.waitlist_entries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWaitlistEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.waitlist_entries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.waitlist_entries.post>[0]
        options?: Parameters<typeof client.waitlist_entries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.waitlist_entries.post>[0]
            options?: Parameters<typeof client.waitlist_entries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.waitlist_entries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWaitlistEntriesWaitlistEntryIdKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}', 'DELETE'] as const
}

export function useDeleteWaitlistEntriesWaitlistEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWaitlistEntriesWaitlistEntryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.waitlist_entries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWaitlistEntriesWaitlistEntryIdInviteKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}/invite', 'POST'] as const
}

export function usePostWaitlistEntriesWaitlistEntryIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWaitlistEntriesWaitlistEntryIdInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .waitlist_entries(params)
          .invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWaitlistEntriesWaitlistEntryIdRejectKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}/reject', 'POST'] as const
}

export function usePostWaitlistEntriesWaitlistEntryIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWaitlistEntriesWaitlistEntryIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .waitlist_entries(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommercePlansKey(options?: Parameters<typeof client.commerce.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/plans', keyArgs] as const
}

export function useGetCommercePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.commerce.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.commerce.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.commerce.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.commerce.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommerceSubscriptionItemsKey(
  options?: Parameters<typeof client.commerce.subscription_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/subscription_items', keyArgs] as const
}

export function useGetCommerceSubscriptionItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.commerce.subscription_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommerceSubscriptionItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce.subscription_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommerceSubscriptionItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.commerce.subscription_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommerceSubscriptionItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce.subscription_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCommerceSubscriptionItemsSubscriptionItemIdKey() {
  return ['commerce', '/commerce/subscription_items/{subscription_item_id}', 'DELETE'] as const
}

export function useDeleteCommerceSubscriptionItemsSubscriptionItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.commerce.subscription_items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommerceSubscriptionItemsSubscriptionItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce
          .subscription_items(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/extend_free_trial',
    'POST',
  ] as const
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.billing
          .subscription_items(params)
          .extend_free_trial.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/price_transition',
    'POST',
  ] as const
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdPriceTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['price_transition']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.billing
          .subscription_items(params)
          .price_transition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/discounts',
    'POST',
  ] as const
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdDiscounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['discounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['discounts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.billing.subscription_items>['discounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.billing.subscription_items>['discounts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.billing.subscription_items>['discounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.billing.subscription_items>['discounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.billing
          .subscription_items(params)
          .discounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/discounts/{discount_id}',
    'DELETE',
  ] as const
}

export function useDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  params2: Parameters<ReturnType<typeof client.billing.subscription_items>['discounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.billing.subscription_items>['discounts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.billing.subscription_items>['discounts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.billing
          .subscription_items(params)
          .discounts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationPermissionsKey(
  options?: Parameters<typeof client.organization_permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_permissions', '/organization_permissions', keyArgs] as const
}

export function useGetOrganizationPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organization_permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization_permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organization_permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationPermissionsKey() {
  return ['organization_permissions', '/organization_permissions', 'POST'] as const
}

export function usePostOrganizationPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization_permissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization_permissions.post>[0]
      options?: Parameters<typeof client.organization_permissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization_permissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization_permissions.post>[0]
        options?: Parameters<typeof client.organization_permissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization_permissions.post>[0]
            options?: Parameters<typeof client.organization_permissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization_permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationPermissionsPermissionIdKey(
  params: Parameters<typeof client.organization_permissions>[0],
) {
  return ['organization_permissions', '/organization_permissions/{permission_id}', params] as const
}

export function useGetOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationPermissionsPermissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationPermissionsPermissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationPermissionsPermissionIdKey() {
  return [
    'organization_permissions',
    '/organization_permissions/{permission_id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization_permissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationPermissionsPermissionIdKey() {
  return ['organization_permissions', '/organization_permissions/{permission_id}', 'PATCH'] as const
}

export function usePatchOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organization_permissions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoleSetsKey(options?: Parameters<typeof client.role_sets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['role_sets', '/role_sets', keyArgs] as const
}

export function useGetRoleSets<
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.role_sets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.role_sets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoleSets<
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.role_sets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.role_sets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoleSetsKey() {
  return ['role_sets', '/role_sets', 'POST'] as const
}

export function usePostRoleSets<
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.role_sets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.role_sets.post>[0]
      options?: Parameters<typeof client.role_sets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoleSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.role_sets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.role_sets.post>[0]
        options?: Parameters<typeof client.role_sets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.role_sets.post>[0]
            options?: Parameters<typeof client.role_sets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.role_sets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoleSetsRoleSetKeyOrIdKey(params: Parameters<typeof client.role_sets>[0]) {
  return ['role_sets', '/role_sets/{role_set_key_or_id}', params] as const
}

export function useGetRoleSetsRoleSetKeyOrId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.role_sets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleSetsRoleSetKeyOrIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.role_sets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoleSetsRoleSetKeyOrId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.role_sets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleSetsRoleSetKeyOrIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.role_sets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRoleSetsRoleSetKeyOrIdKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}', 'PATCH'] as const
}

export function usePatchRoleSetsRoleSetKeyOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoleSetsRoleSetKeyOrIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.role_sets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.role_sets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.role_sets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoleSetsRoleSetKeyOrIdReplaceKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/replace', 'POST'] as const
}

export function usePostRoleSetsRoleSetKeyOrIdReplace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoleSetsRoleSetKeyOrIdReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[0]
            options?: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.role_sets(params).replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoleSetsRoleSetKeyOrIdRolesKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/roles', 'POST'] as const
}

export function usePostRoleSetsRoleSetKeyOrIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoleSetsRoleSetKeyOrIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.role_sets(params).roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoleSetsRoleSetKeyOrIdRolesReplaceKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/roles/replace', 'POST'] as const
}

export function usePostRoleSetsRoleSetKeyOrIdRolesReplace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoleSetsRoleSetKeyOrIdRolesReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[0]
        options?: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[0]
            options?: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .role_sets(params)
          .roles.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function useGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsSchemasKey(options: Parameters<typeof client.logs.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/schemas', keyArgs] as const
}

export function useGetLogsSchemas<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.schemas.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.logs.schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsSchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsSchemas<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.schemas.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.logs.schemas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsSchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsTypesKey() {
  return ['logs', '/logs/types'] as const
}

export function useGetLogsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsGroupsGroupIdEventsKey(
  params: Parameters<typeof client.logs.groups>[0],
  options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/groups/{group_id}/events', params, keyArgs] as const
}

export function useGetLogsGroupsGroupIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsGroupsGroupIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.groups(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsGroupsGroupIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsGroupsGroupIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.groups(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLogsEventTimeAndIdKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{event_time_and_id}', params] as const
}

export function useGetLogsEventTimeAndId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsEventTimeAndIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsEventTimeAndId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLogsEventTimeAndIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminPortalLinkTokensKey() {
  return ['admin_portal_link_tokens', '/admin_portal_link_tokens', 'POST'] as const
}

export function usePostAdminPortalLinkTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin_portal_link_tokens.post>[0]
      options?: Parameters<typeof client.admin_portal_link_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminPortalLinkTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin_portal_link_tokens.post>[0]
        options?: Parameters<typeof client.admin_portal_link_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin_portal_link_tokens.post>[0]
            options?: Parameters<typeof client.admin_portal_link_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin_portal_link_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeKey() {
  return [
    'admin_portal_link_tokens',
    '/admin_portal_link_tokens/{adminPortalLinkTokenID}/revoke',
    'POST',
  ] as const
}

export function usePostAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin_portal_link_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .admin_portal_link_tokens(params)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysKey(options: Parameters<typeof client.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_keys', '/api_keys', keyArgs] as const
}

export function useGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeysKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_keys.post>[0]
        options?: Parameters<typeof client.api_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_keys.post>[0]
            options?: Parameters<typeof client.api_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysApiKeyIDKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{apiKeyID}', params] as const
}

export function useGetApiKeysApiKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeysApiKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiKeysApiKeyIDKey() {
  return ['api_keys', '/api_keys/{apiKeyID}', 'DELETE'] as const
}

export function useDeleteApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeysApiKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiKeysApiKeyIDKey() {
  return ['api_keys', '/api_keys/{apiKeyID}', 'PATCH'] as const
}

export function usePatchApiKeysApiKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiKeysApiKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysApiKeyIDSecretKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{apiKeyID}/secret', params] as const
}

export function useGetApiKeysApiKeyIDSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIDSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeysApiKeyIDSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIDSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeysApiKeyIDRevokeKey() {
  return ['api_keys', '/api_keys/{apiKeyID}/revoke', 'POST'] as const
}

export function usePostApiKeysApiKeyIDRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysApiKeyIDRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeysVerifyKey() {
  return ['api_keys', '/api_keys/verify', 'POST'] as const
}

export function usePostApiKeysVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_keys.verify.post>[0]
      options?: Parameters<typeof client.api_keys.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_keys.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_keys.verify.post>[0]
        options?: Parameters<typeof client.api_keys.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_keys.verify.post>[0]
            options?: Parameters<typeof client.api_keys.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetM2mTokensKey(options: Parameters<typeof client.m2m_tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['m2m_tokens', '/m2m_tokens', keyArgs] as const
}

export function useGetM2mTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.m2m_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetM2mTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.m2m_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetM2mTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.m2m_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetM2mTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.m2m_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostM2mTokensKey() {
  return ['m2m_tokens', '/m2m_tokens', 'POST'] as const
}

export function usePostM2mTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.m2m_tokens.post>[0]
      options?: Parameters<typeof client.m2m_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostM2mTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.m2m_tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.m2m_tokens.post>[0]
        options?: Parameters<typeof client.m2m_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.m2m_tokens.post>[0]
            options?: Parameters<typeof client.m2m_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.m2m_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostM2mTokensM2mTokenIdRevokeKey() {
  return ['m2m_tokens', '/m2m_tokens/{m2m_token_id}/revoke', 'POST'] as const
}

export function usePostM2mTokensM2mTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.m2m_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostM2mTokensM2mTokenIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.m2m_tokens(params).revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostM2mTokensVerifyKey() {
  return ['m2m_tokens', '/m2m_tokens/verify', 'POST'] as const
}

export function usePostM2mTokensVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.m2m_tokens.verify.post>[0]
      options?: Parameters<typeof client.m2m_tokens.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostM2mTokensVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.m2m_tokens.verify.post>[0]
        options?: Parameters<typeof client.m2m_tokens.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.m2m_tokens.verify.post>[0]
            options?: Parameters<typeof client.m2m_tokens.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.m2m_tokens.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthApplicationsAccessTokensVerifyKey() {
  return ['oauth_applications', '/oauth_applications/access_tokens/verify', 'POST'] as const
}

export function usePostOauthApplicationsAccessTokensVerify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[0]
      options?: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthApplicationsAccessTokensVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[0]
        options?: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[0]
            options?: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth_applications.access_tokens.verify.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
