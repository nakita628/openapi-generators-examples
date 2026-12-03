import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPublicInterstitialQueryKey(
  options?: Parameters<typeof client.public.interstitial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/interstitial', keyArgs] as const
}

export function getPublicInterstitialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.interstitial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.interstitial.get>>['error'], null>,
>(options?: Parameters<typeof client.public.interstitial.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.public.interstitial.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicInterstitialQueryKey>
  >({
    queryKey: getPublicInterstitialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.interstitial.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePublicInterstitial<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.interstitial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.interstitial.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.public.interstitial.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicInterstitialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.interstitial.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublicInterstitialQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublicInterstitial<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.interstitial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.interstitial.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.public.interstitial.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicInterstitialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.interstitial.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublicInterstitialQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJwksQueryKey() {
  return ['jwks', '/jwks'] as const
}

export function getJwksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwks.get>>['error'], null>,
>(options?: Parameters<typeof client.jwks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJwksQueryKey>
  >({
    queryKey: getJwksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jwks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJwks<
  TData = Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jwks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJwks<
  TData = Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jwks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jwks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClientsQueryKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients', keyArgs] as const
}

export function getClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsQueryKey>
  >({
    queryKey: getClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientsVerifyMutationKey() {
  return ['clients', '/clients/verify', 'POST'] as const
}

export function getPostClientsVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clients.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clients.verify.post>[0]
      options?: Parameters<typeof client.clients.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientsVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clients.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clients.verify.post>[0]
          options?: Parameters<typeof client.clients.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsClientIdQueryKey(params: Parameters<typeof client.clients>[0]) {
  return ['clients', '/clients/{client_id}', params] as const
}

export function getClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsClientIdQueryKey>
  >({
    queryKey: getClientsClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientsClientIdRevokeMutationKey() {
  return ['clients', '/clients/{client_id}/revoke', 'POST'] as const
}

export function getPostClientsClientIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsClientIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientsClientIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsClientIdRevokeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailAddressesMutationKey() {
  return ['email_addresses', '/email_addresses', 'POST'] as const
}

export function getPostEmailAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email_addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email_addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email_addresses.post>[0]
      options?: Parameters<typeof client.email_addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email_addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email_addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.email_addresses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.email_addresses.post>[0]
          options?: Parameters<typeof client.email_addresses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailAddressesEmailAddressIdQueryKey(
  params: Parameters<typeof client.email_addresses>[0],
) {
  return ['email_addresses', '/email_addresses/{email_address_id}', params] as const
}

export function getEmailAddressesEmailAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: Parameters<ReturnType<typeof client.email_addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailAddressesEmailAddressIdQueryKey>
  >({
    queryKey: getEmailAddressesEmailAddressIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .email_addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmailAddressesEmailAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailAddressesEmailAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.email_addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmailAddressesEmailAddressIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailAddressesEmailAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.email_addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailAddressesEmailAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.email_addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailAddressesEmailAddressIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEmailAddressesEmailAddressIdMutationKey() {
  return ['email_addresses', '/email_addresses/{email_address_id}', 'DELETE'] as const
}

export function getDeleteEmailAddressesEmailAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.email_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailAddressesEmailAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email_addresses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.email_addresses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.email_addresses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEmailAddressesEmailAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEmailAddressesEmailAddressIdMutationKey() {
  return ['email_addresses', '/email_addresses/{email_address_id}', 'PATCH'] as const
}

export function getPatchEmailAddressesEmailAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.email_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.email_addresses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.email_addresses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEmailAddressesEmailAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email_addresses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.email_addresses>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.email_addresses>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.email_addresses>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEmailAddressesEmailAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailAddressesEmailAddressIdPrepareVerificationMutationKey() {
  return [
    'email_addresses',
    '/email_addresses/{email_address_id}/prepare_verification',
    'POST',
  ] as const
}

export function getPostEmailAddressesEmailAddressIdPrepareVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.email_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.email_addresses>['prepare_verification']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.email_addresses>['prepare_verification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailAddressesEmailAddressIdPrepareVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .email_addresses(params)
        .prepare_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailAddressesEmailAddressIdPrepareVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.email_addresses>['prepare_verification']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.email_addresses>['prepare_verification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.email_addresses>['prepare_verification']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailAddressesEmailAddressIdPrepareVerificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailAddressesEmailAddressIdAttemptVerificationMutationKey() {
  return [
    'email_addresses',
    '/email_addresses/{email_address_id}/attempt_verification',
    'POST',
  ] as const
}

export function getPostEmailAddressesEmailAddressIdAttemptVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.email_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.email_addresses>['attempt_verification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailAddressesEmailAddressIdAttemptVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .email_addresses(params)
        .attempt_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailAddressesEmailAddressIdAttemptVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.email_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.email_addresses>['attempt_verification']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.email_addresses>['attempt_verification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.email_addresses>['attempt_verification']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailAddressesEmailAddressIdAttemptVerificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdEmailAddressMutationKey() {
  return ['users', '/users/{user_id}/email_address', 'PUT'] as const
}

export function getPutUsersUserIdEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['email_address']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['email_address']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).email_address.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['email_address']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['email_address']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['email_address']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdEmailAddressMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersMutationKey() {
  return ['phone_numbers', '/phone_numbers', 'POST'] as const
}

export function getPostPhoneNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.phone_numbers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.phone_numbers.post>[0]
          options?: Parameters<typeof client.phone_numbers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersPhoneNumberIdQueryKey(
  params: Parameters<typeof client.phone_numbers>[0],
) {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', params] as const
}

export function getPhoneNumbersPhoneNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
  >({
    queryKey: getPhoneNumbersPhoneNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumbersPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhoneNumbersPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumbersPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhoneNumbersPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePhoneNumbersPhoneNumberIdMutationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', 'DELETE'] as const
}

export function getDeletePhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone_numbers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumbersPhoneNumberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersPhoneNumberIdMutationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}', 'PATCH'] as const
}

export function getPatchPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone_numbers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersPhoneNumberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersPhoneNumberIdPrepareVerificationMutationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}/prepare_verification', 'POST'] as const
}

export function getPostPhoneNumbersPhoneNumberIdPrepareVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone_numbers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersPhoneNumberIdPrepareVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .prepare_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersPhoneNumberIdPrepareVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.phone_numbers>['prepare_verification']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.phone_numbers>['prepare_verification']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersPhoneNumberIdPrepareVerificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersPhoneNumberIdAttemptVerificationMutationKey() {
  return ['phone_numbers', '/phone_numbers/{phone_number_id}/attempt_verification', 'POST'] as const
}

export function getPostPhoneNumbersPhoneNumberIdAttemptVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.phone_numbers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersPhoneNumberIdAttemptVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .attempt_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersPhoneNumberIdAttemptVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.phone_numbers>['attempt_verification']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.phone_numbers>['attempt_verification']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersPhoneNumberIdAttemptVerificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdPhoneNumberMutationKey() {
  return ['users', '/users/{user_id}/phone_number', 'PUT'] as const
}

export function getPutUsersUserIdPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).phone_number.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['phone_number']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['phone_number']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdPhoneNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionsQueryKey(options?: Parameters<typeof client.sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions', keyArgs] as const
}

export function getSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsQueryKey>
  >({
    queryKey: getSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSessionsMutationKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function getPostSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sessions.post>[0]
          options?: Parameters<typeof client.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionsSessionIdQueryKey(params: Parameters<typeof client.sessions>[0]) {
  return ['sessions', '/sessions/{session_id}', params] as const
}

export function getSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsSessionIdQueryKey>
  >({
    queryKey: getSessionsSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSessionsSessionIdMutationKey() {
  return ['sessions', '/sessions/{session_id}', 'PATCH'] as const
}

export function getPatchSessionsSessionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSessionsSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSessionsSessionIdRefreshMutationKey() {
  return ['sessions', '/sessions/{session_id}/refresh', 'POST'] as const
}

export function getPostSessionsSessionIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['refresh']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['refresh']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdRefreshMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionsSessionIdReverificationsReverificationIdQueryKey(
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

export function getSessionsSessionIdReverificationsReverificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['reverifications']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsSessionIdReverificationsReverificationIdQueryKey>
  >({
    queryKey: getSessionsSessionIdReverificationsReverificationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sessions(params)
        .reverifications(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSessionsSessionIdReverificationsReverificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdReverificationsReverificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSessionsSessionIdReverificationsReverificationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSessionsSessionIdReverificationsReverificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdReverificationsReverificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sessions>['reverifications']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSessionsSessionIdReverificationsReverificationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSessionsSessionIdRevokeMutationKey() {
  return ['sessions', '/sessions/{session_id}/revoke', 'POST'] as const
}

export function getPostSessionsSessionIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdRevokeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSessionsSessionIdTokensMutationKey() {
  return ['sessions', '/sessions/{session_id}/tokens', 'POST'] as const
}

export function getPostSessionsSessionIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdTokensMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSessionsSessionIdTokensTemplateNameMutationKey() {
  return ['sessions', '/sessions/{session_id}/tokens/{template_name}', 'POST'] as const
}

export function getPostSessionsSessionIdTokensTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdTokensTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).tokens(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdTokensTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  params2: Parameters<ReturnType<typeof client.sessions>['tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sessions>['tokens']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdTokensTemplateNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesTemplateTypeQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{template_type}', params, keyArgs] as const
}

export function getTemplatesTemplateTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateTypeQueryKey>
  >({
    queryKey: getTemplatesTemplateTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesTemplateType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesTemplateTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesTemplateType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesTemplateTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTemplatesTemplateTypeSlugQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return ['templates', '/templates/{template_type}/{slug}', params, params2] as const
}

export function getTemplatesTemplateTypeSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateTypeSlugQueryKey>
  >({
    queryKey: getTemplatesTemplateTypeSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesTemplateTypeSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateTypeSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesTemplateTypeSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesTemplateTypeSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateTypeSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesTemplateTypeSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTemplatesTemplateTypeSlugMutationKey() {
  return ['templates', '/templates/{template_type}/{slug}', 'PUT'] as const
}

export function getPutTemplatesTemplateTypeSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesTemplateTypeSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTemplatesTemplateTypeSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTemplatesTemplateTypeSlugMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesTemplateTypeSlugRevertMutationKey() {
  return ['templates', '/templates/{template_type}/{slug}/revert', 'POST'] as const
}

export function getPostTemplatesTemplateTypeSlugRevertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateTypeSlugRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params)(params2).revert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateTypeSlugRevert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['revert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateTypeSlugRevertMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesTemplateTypeSlugPreviewMutationKey() {
  return ['templates', '/templates/{template_type}/{slug}/preview', 'POST'] as const
}

export function getPostTemplatesTemplateTypeSlugPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateTypeSlugPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params)(params2).preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateTypeSlugPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.templates>>['preview']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.templates>>['preview']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateTypeSlugPreviewMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesTemplateTypeSlugToggleDeliveryMutationKey() {
  return ['templates', '/templates/{template_type}/{slug}/toggle_delivery', 'POST'] as const
}

export function getPostTemplatesTemplateTypeSlugToggleDeliveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateTypeSlugToggleDeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .templates(params)(params2)
        .toggle_delivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateTypeSlugToggleDelivery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.templates>>['toggle_delivery']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateTypeSlugToggleDeliveryMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersCountQueryKey(options?: Parameters<typeof client.users.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/count', keyArgs] as const
}

export function getUsersCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.count.get>>['error'], null>,
>(options?: Parameters<typeof client.users.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersCountQueryKey>
  >({
    queryKey: getUsersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersCount<
  TData = Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersCount<
  TData = Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdBanMutationKey() {
  return ['users', '/users/{user_id}/ban', 'POST'] as const
}

export function getPostUsersUserIdBanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['ban']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['ban']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).ban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['ban']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['ban']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['ban']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdBanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdUnbanMutationKey() {
  return ['users', '/users/{user_id}/unban', 'POST'] as const
}

export function getPostUsersUserIdUnbanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['unban']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['unban']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdUnbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).unban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdUnban<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['unban']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['unban']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['unban']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdUnbanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersBanMutationKey() {
  return ['users', '/users/ban', 'POST'] as const
}

export function getPostUsersBanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ban.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.ban.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.ban.post>[0]
      options?: Parameters<typeof client.users.ban.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.ban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersBan<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ban.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.ban.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.ban.post>[0]
          options?: Parameters<typeof client.users.ban.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersBanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUnbanMutationKey() {
  return ['users', '/users/unban', 'POST'] as const
}

export function getPostUsersUnbanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.unban.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.unban.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.unban.post>[0]
      options?: Parameters<typeof client.users.unban.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUnbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.unban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUnban<
  TError = Exclude<Awaited<ReturnType<typeof client.users.unban.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.unban.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.unban.post>[0]
          options?: Parameters<typeof client.users.unban.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUnbanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdLockMutationKey() {
  return ['users', '/users/{user_id}/lock', 'POST'] as const
}

export function getPostUsersUserIdLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['lock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['lock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['lock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['lock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdLockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdUnlockMutationKey() {
  return ['users', '/users/{user_id}/unlock', 'POST'] as const
}

export function getPostUsersUserIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdUnlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdMergeMutationKey() {
  return ['users', '/users/{user_id}/merge', 'POST'] as const
}

export function getPostUsersUserIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['merge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['merge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['merge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdMergeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdProfileImageMutationKey() {
  return ['users', '/users/{user_id}/profile_image', 'POST'] as const
}

export function getPostUsersUserIdProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).profile_image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['profile_image']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdProfileImageMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdProfileImageMutationKey() {
  return ['users', '/users/{user_id}/profile_image', 'DELETE'] as const
}

export function getDeleteUsersUserIdProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).profile_image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile_image']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['profile_image']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdProfileImageMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdMetadataMutationKey() {
  return ['users', '/users/{user_id}/metadata', 'PUT'] as const
}

export function getPutUsersUserIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['metadata']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['metadata']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['metadata']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMetadataMutationKey() {
  return ['users', '/users/{user_id}/metadata', 'PATCH'] as const
}

export function getPatchUsersUserIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMetadataMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdBillingSubscriptionQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_id}/billing/subscription', params] as const
}

export function getUsersUserIdBillingSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['billing']['subscription']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdBillingSubscriptionQueryKey>
  >({
    queryKey: getUsersUserIdBillingSubscriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .billing.subscription.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdBillingSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdBillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['billing']['subscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdBillingSubscriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdBillingSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['billing']['subscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdBillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['billing']['subscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdBillingSubscriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdBillingCreditsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/billing/credits', params] as const
}

export function getUsersUserIdBillingCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdBillingCreditsQueryKey>
  >({
    queryKey: getUsersUserIdBillingCreditsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .billing.credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdBillingCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdBillingCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdBillingCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdBillingCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdBillingCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdBillingCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserIdBillingCreditsMutationKey() {
  return ['users', '/users/{user_id}/billing/credits', 'POST'] as const
}

export function getPostUsersUserIdBillingCreditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdBillingCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).billing.credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdBillingCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['billing']['credits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['billing']['credits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdBillingCreditsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdOauthAccessTokensProviderQueryKey(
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

export function getUsersUserIdOauthAccessTokensProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['oauth_access_tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOauthAccessTokensProviderQueryKey>
  >({
    queryKey: getUsersUserIdOauthAccessTokensProviderQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .oauth_access_tokens(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdOauthAccessTokensProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOauthAccessTokensProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdOauthAccessTokensProviderQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdOauthAccessTokensProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOauthAccessTokensProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['oauth_access_tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdOauthAccessTokensProviderQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdOrganizationMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/organization_memberships', params, keyArgs] as const
}

export function getUsersUserIdOrganizationMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOrganizationMembershipsQueryKey>
  >({
    queryKey: getUsersUserIdOrganizationMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .organization_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdOrganizationMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrganizationMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdOrganizationMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdOrganizationMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['organization_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrganizationMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['organization_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdOrganizationMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdOrganizationInvitationsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/organization_invitations', params, keyArgs] as const
}

export function getUsersUserIdOrganizationInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOrganizationInvitationsQueryKey>
  >({
    queryKey: getUsersUserIdOrganizationInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .organization_invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdOrganizationInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrganizationInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdOrganizationInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdOrganizationInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['organization_invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrganizationInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['organization_invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdOrganizationInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserIdRemovePasswordMutationKey() {
  return ['users', '/users/{user_id}/remove_password', 'POST'] as const
}

export function getPostUsersUserIdRemovePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdRemovePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).remove_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdRemovePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['remove_password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['remove_password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdRemovePasswordMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdVerifyPasswordMutationKey() {
  return ['users', '/users/{user_id}/verify_password', 'POST'] as const
}

export function getPostUsersUserIdVerifyPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdVerifyPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).verify_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdVerifyPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['verify_password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['verify_password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdVerifyPasswordMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdVerifyTotpMutationKey() {
  return ['users', '/users/{user_id}/verify_totp', 'POST'] as const
}

export function getPostUsersUserIdVerifyTotpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdVerifyTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).verify_totp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdVerifyTotp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['verify_totp']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['verify_totp']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdVerifyTotpMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMfaMutationKey() {
  return ['users', '/users/{user_id}/mfa', 'DELETE'] as const
}

export function getDeleteUsersUserIdMfaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).mfa.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdMfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['mfa']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMfaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdBackupCodeMutationKey() {
  return ['users', '/users/{user_id}/backup_code', 'DELETE'] as const
}

export function getDeleteUsersUserIdBackupCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdBackupCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).backup_code.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdBackupCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['backup_code']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['backup_code']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdBackupCodeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdPasskeysPasskeyIdentificationIdMutationKey() {
  return ['users', '/users/{user_id}/passkeys/{passkey_identification_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdPasskeysPasskeyIdentificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['passkeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdPasskeysPasskeyIdentificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).passkeys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdPasskeysPasskeyIdentificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['passkeys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['passkeys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdPasskeysPasskeyIdentificationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdTrustedDevicesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/trusted_devices', params] as const
}

export function getUsersUserIdTrustedDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['trusted_devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTrustedDevicesQueryKey>
  >({
    queryKey: getUsersUserIdTrustedDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .trusted_devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdTrustedDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTrustedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['trusted_devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdTrustedDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdTrustedDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['trusted_devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTrustedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['trusted_devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdTrustedDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdMutationKey() {
  return ['users', '/users/{user_id}/trusted_devices/{trusted_device_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['trusted_devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .trusted_devices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdTrustedDevicesTrustedDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['trusted_devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['trusted_devices']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdTrustedDevicesTrustedDeviceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdMutationKey() {
  return [
    'users',
    '/users/{user_id}/web3_wallets/{web3_wallet_identification_id}',
    'DELETE',
  ] as const
}

export function getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['web3_wallets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).web3_wallets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['web3_wallets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['web3_wallets']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdTotpMutationKey() {
  return ['users', '/users/{user_id}/totp', 'DELETE'] as const
}

export function getDeleteUsersUserIdTotpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).totp.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdTotp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['totp']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['totp']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdTotpMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdExternalAccountsExternalAccountIdMutationKey() {
  return ['users', '/users/{user_id}/external_accounts/{external_account_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdExternalAccountsExternalAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['external_accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdExternalAccountsExternalAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .external_accounts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdExternalAccountsExternalAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['external_accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['external_accounts']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdExternalAccountsExternalAccountIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvitationsQueryKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function getInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsQueryKey>
  >({
    queryKey: getInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvitationsMutationKey() {
  return ['invitations', '/invitations', 'POST'] as const
}

export function getPostInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.post>[0]
      options?: Parameters<typeof client.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.post>[0]
          options?: Parameters<typeof client.invitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitationsBulkMutationKey() {
  return ['invitations', '/invitations/bulk', 'POST'] as const
}

export function getPostInvitationsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.bulk.post>[0]
      options?: Parameters<typeof client.invitations.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.bulk.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.bulk.post>[0]
          options?: Parameters<typeof client.invitations.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitationsInvitationIdMutationKey() {
  return ['invitations', '/invitations/{invitation_id}', 'DELETE'] as const
}

export function getDeleteInvitationsInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitationsInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitationsInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitationsInvitationIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitationsInvitationIdRevokeMutationKey() {
  return ['invitations', '/invitations/{invitation_id}/revoke', 'POST'] as const
}

export function getPostInvitationsInvitationIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsInvitationIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsInvitationIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invitations>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsInvitationIdRevokeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationInvitationsQueryKey(
  options?: Parameters<typeof client.organization_invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_invitations', '/organization_invitations', keyArgs] as const
}

export function getOrganizationInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.organization_invitations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization_invitations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationInvitationsQueryKey>
  >({
    queryKey: getOrganizationInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization_invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAllowlistIdentifiersQueryKey(
  options?: Parameters<typeof client.allowlist_identifiers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allowlist_identifiers', '/allowlist_identifiers', keyArgs] as const
}

export function getAllowlistIdentifiersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>['error'], null>,
>(options?: Parameters<typeof client.allowlist_identifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAllowlistIdentifiersQueryKey>
  >({
    queryKey: getAllowlistIdentifiersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.allowlist_identifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllowlistIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowlistIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allowlist_identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllowlistIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllowlistIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.allowlist_identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowlistIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allowlist_identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllowlistIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAllowlistIdentifiersMutationKey() {
  return ['allowlist_identifiers', '/allowlist_identifiers', 'POST'] as const
}

export function getPostAllowlistIdentifiersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.allowlist_identifiers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.allowlist_identifiers.post>[0]
      options?: Parameters<typeof client.allowlist_identifiers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllowlistIdentifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allowlist_identifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAllowlistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlist_identifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.allowlist_identifiers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.allowlist_identifiers.post>[0]
          options?: Parameters<typeof client.allowlist_identifiers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAllowlistIdentifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAllowlistIdentifiersIdentifierIdMutationKey() {
  return ['allowlist_identifiers', '/allowlist_identifiers/{identifier_id}', 'DELETE'] as const
}

export function getDeleteAllowlistIdentifiersIdentifierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.allowlist_identifiers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAllowlistIdentifiersIdentifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allowlist_identifiers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAllowlistIdentifiersIdentifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.allowlist_identifiers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allowlist_identifiers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.allowlist_identifiers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAllowlistIdentifiersIdentifierIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBlocklistIdentifiersQueryKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers'] as const
}

export function getBlocklistIdentifiersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>['error'], null>,
>(options?: Parameters<typeof client.blocklist_identifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlocklistIdentifiersQueryKey>
  >({
    queryKey: getBlocklistIdentifiersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocklist_identifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlocklistIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocklistIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocklist_identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlocklistIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlocklistIdentifiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.blocklist_identifiers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocklistIdentifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocklist_identifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlocklistIdentifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBlocklistIdentifiersMutationKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers', 'POST'] as const
}

export function getPostBlocklistIdentifiersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blocklist_identifiers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.blocklist_identifiers.post>[0]
      options?: Parameters<typeof client.blocklist_identifiers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlocklistIdentifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklist_identifiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBlocklistIdentifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklist_identifiers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.blocklist_identifiers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.blocklist_identifiers.post>[0]
          options?: Parameters<typeof client.blocklist_identifiers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBlocklistIdentifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBlocklistIdentifiersIdentifierIdMutationKey() {
  return ['blocklist_identifiers', '/blocklist_identifiers/{identifier_id}', 'DELETE'] as const
}

export function getDeleteBlocklistIdentifiersIdentifierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blocklist_identifiers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlocklistIdentifiersIdentifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklist_identifiers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBlocklistIdentifiersIdentifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.blocklist_identifiers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocklist_identifiers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.blocklist_identifiers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBlocklistIdentifiersIdentifierIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBetaFeaturesInstanceSettingsMutationKey() {
  return ['beta_features', '/beta_features/instance_settings', 'PATCH'] as const
}

export function getPatchBetaFeaturesInstanceSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.beta_features.instance_settings.patch>[0]
      options?: Parameters<typeof client.beta_features.instance_settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBetaFeaturesInstanceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta_features.instance_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBetaFeaturesInstanceSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.beta_features.instance_settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.beta_features.instance_settings.patch>[0]
          options?: Parameters<typeof client.beta_features.instance_settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBetaFeaturesInstanceSettingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBetaFeaturesDomainMutationKey() {
  return ['beta_features', '/beta_features/domain', 'PUT'] as const
}

export function getPutBetaFeaturesDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.beta_features.domain.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.beta_features.domain.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.beta_features.domain.put>[0]
      options?: Parameters<typeof client.beta_features.domain.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBetaFeaturesDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.beta_features.domain.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBetaFeaturesDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.beta_features.domain.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.beta_features.domain.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.beta_features.domain.put>[0]
          options?: Parameters<typeof client.beta_features.domain.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBetaFeaturesDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActorTokensMutationKey() {
  return ['actor_tokens', '/actor_tokens', 'POST'] as const
}

export function getPostActorTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.actor_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.actor_tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.actor_tokens.post>[0]
      options?: Parameters<typeof client.actor_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActorTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actor_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActorTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.actor_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.actor_tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.actor_tokens.post>[0]
          options?: Parameters<typeof client.actor_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActorTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActorTokensActorTokenIdRevokeMutationKey() {
  return ['actor_tokens', '/actor_tokens/{actor_token_id}/revoke', 'POST'] as const
}

export function getPostActorTokensActorTokenIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actor_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActorTokensActorTokenIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actor_tokens(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActorTokensActorTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actor_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actor_tokens>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.actor_tokens>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActorTokensActorTokenIdRevokeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsQueryKey() {
  return ['domains', '/domains'] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.domains.post>[0]
          options?: Parameters<typeof client.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainsDomainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDomainsDomainIdMutationKey() {
  return ['domains', '/domains/{domain_id}', 'PATCH'] as const
}

export function getPatchDomainsDomainIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomainsDomainId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.domains>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.domains>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDomainsDomainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceQueryKey() {
  return ['instance', '/instance'] as const
}

export function getInstanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: Parameters<typeof client.instance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceQueryKey>
  >({
    queryKey: getInstanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchInstanceMutationKey() {
  return ['instance', '/instance', 'PATCH'] as const
}

export function getPatchInstanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instance.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instance.patch>[0]
      options?: Parameters<typeof client.instance.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.instance.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.instance.patch>[0]
          options?: Parameters<typeof client.instance.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchInstanceRestrictionsMutationKey() {
  return ['instance', '/instance/restrictions', 'PATCH'] as const
}

export function getPatchInstanceRestrictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.restrictions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.restrictions.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.instance.restrictions.patch>[0]
      options?: Parameters<typeof client.instance.restrictions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.restrictions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstanceRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.restrictions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.restrictions.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.instance.restrictions.patch>[0]
          options?: Parameters<typeof client.instance.restrictions.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceRestrictionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceProtectQueryKey() {
  return ['instance', '/instance/protect'] as const
}

export function getInstanceProtectQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.get>>['error'], null>,
>(options?: Parameters<typeof client.instance.protect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceProtectQueryKey>
  >({
    queryKey: getInstanceProtectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.protect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceProtect<
  TData = Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceProtectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.protect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstanceProtectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstanceProtect<
  TData = Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.protect.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceProtectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.protect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstanceProtectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchInstanceProtectMutationKey() {
  return ['instance', '/instance/protect', 'PATCH'] as const
}

export function getPatchInstanceProtectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instance.protect.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instance.protect.patch>[0]
      options?: Parameters<typeof client.instance.protect.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceProtectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.protect.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstanceProtect<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.protect.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.instance.protect.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.instance.protect.patch>[0]
          options?: Parameters<typeof client.instance.protect.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceProtectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceCommunicationQueryKey() {
  return ['instance', '/instance/communication'] as const
}

export function getInstanceCommunicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.communication.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.get>>['error'], null>,
>(options?: Parameters<typeof client.instance.communication.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instance.communication.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceCommunicationQueryKey>
  >({
    queryKey: getInstanceCommunicationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.communication.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceCommunication<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.communication.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.communication.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.communication.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstanceCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstanceCommunication<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.communication.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.communication.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.communication.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstanceCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchInstanceCommunicationMutationKey() {
  return ['instance', '/instance/communication', 'PATCH'] as const
}

export function getPatchInstanceCommunicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.communication.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.instance.communication.patch>[0]
      options?: Parameters<typeof client.instance.communication.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceCommunicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.communication.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstanceCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.communication.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.communication.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.instance.communication.patch>[0]
          options?: Parameters<typeof client.instance.communication.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceCommunicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceOauthApplicationSettingsQueryKey() {
  return ['instance', '/instance/oauth_application_settings'] as const
}

export function getInstanceOauthApplicationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.instance.oauth_application_settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceOauthApplicationSettingsQueryKey>
  >({
    queryKey: getInstanceOauthApplicationSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.oauth_application_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceOauthApplicationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceOauthApplicationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.oauth_application_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceOauthApplicationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceOauthApplicationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.oauth_application_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceOauthApplicationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.oauth_application_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceOauthApplicationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchInstanceOauthApplicationSettingsMutationKey() {
  return ['instance', '/instance/oauth_application_settings', 'PATCH'] as const
}

export function getPatchInstanceOauthApplicationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.instance.oauth_application_settings.patch>[0]
      options?: Parameters<typeof client.instance.oauth_application_settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceOauthApplicationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.oauth_application_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstanceOauthApplicationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.oauth_application_settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.instance.oauth_application_settings.patch>[0]
          options?: Parameters<typeof client.instance.oauth_application_settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceOauthApplicationSettingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInstanceChangeDomainMutationKey() {
  return ['instance', '/instance/change_domain', 'POST'] as const
}

export function getPostInstanceChangeDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.change_domain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.change_domain.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.instance.change_domain.post>[0]
      options?: Parameters<typeof client.instance.change_domain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceChangeDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.change_domain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstanceChangeDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.change_domain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.change_domain.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.instance.change_domain.post>[0]
          options?: Parameters<typeof client.instance.change_domain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstanceChangeDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceOrganizationSettingsQueryKey() {
  return ['instance', '/instance/organization_settings'] as const
}

export function getInstanceOrganizationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.instance.organization_settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceOrganizationSettingsQueryKey>
  >({
    queryKey: getInstanceOrganizationSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.organization_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceOrganizationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceOrganizationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.organization_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceOrganizationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceOrganizationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.organization_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceOrganizationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.organization_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceOrganizationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchInstanceOrganizationSettingsMutationKey() {
  return ['instance', '/instance/organization_settings', 'PATCH'] as const
}

export function getPatchInstanceOrganizationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.instance.organization_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.instance.organization_settings.patch>[0]
      options?: Parameters<typeof client.instance.organization_settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInstanceOrganizationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.organization_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInstanceOrganizationSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.instance.organization_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.instance.organization_settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.instance.organization_settings.patch>[0]
          options?: Parameters<typeof client.instance.organization_settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInstanceOrganizationSettingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksSvixMutationKey() {
  return ['webhooks', '/webhooks/svix', 'POST'] as const
}

export function getPostWebhooksSvixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.svix.post>[0]
      options?: Parameters<typeof client.webhooks.svix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksSvixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.svix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksSvix<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.svix.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.svix.post>[0]
          options?: Parameters<typeof client.webhooks.svix.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksSvixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksSvixMutationKey() {
  return ['webhooks', '/webhooks/svix', 'DELETE'] as const
}

export function getDeleteWebhooksSvixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.svix.delete>[0]
      options?: Parameters<typeof client.webhooks.svix.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksSvixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.svix.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksSvix<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.svix.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.svix.delete>[0]
          options?: Parameters<typeof client.webhooks.svix.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksSvixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksSvixUrlMutationKey() {
  return ['webhooks', '/webhooks/svix_url', 'POST'] as const
}

export function getPostWebhooksSvixUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.svix_url.post>[0]
      options?: Parameters<typeof client.webhooks.svix_url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksSvixUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.svix_url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksSvixUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.svix_url.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.svix_url.post>[0]
          options?: Parameters<typeof client.webhooks.svix_url.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksSvixUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJwtTemplatesQueryKey(options?: Parameters<typeof client.jwt_templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jwt_templates', '/jwt_templates', keyArgs] as const
}

export function getJwtTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.jwt_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJwtTemplatesQueryKey>
  >({
    queryKey: getJwtTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jwt_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJwtTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJwtTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jwt_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJwtTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJwtTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jwt_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJwtTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jwt_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJwtTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJwtTemplatesMutationKey() {
  return ['jwt_templates', '/jwt_templates', 'POST'] as const
}

export function getPostJwtTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jwt_templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jwt_templates.post>[0]
      options?: Parameters<typeof client.jwt_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJwtTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jwt_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJwtTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jwt_templates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jwt_templates.post>[0]
          options?: Parameters<typeof client.jwt_templates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJwtTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJwtTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.jwt_templates>[0],
) {
  return ['jwt_templates', '/jwt_templates/{template_id}', params] as const
}

export function getJwtTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: Parameters<ReturnType<typeof client.jwt_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJwtTemplatesTemplateIdQueryKey>
  >({
    queryKey: getJwtTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jwt_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJwtTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJwtTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jwt_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJwtTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJwtTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJwtTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jwt_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJwtTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteJwtTemplatesTemplateIdMutationKey() {
  return ['jwt_templates', '/jwt_templates/{template_id}', 'DELETE'] as const
}

export function getDeleteJwtTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jwt_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJwtTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jwt_templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.jwt_templates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteJwtTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchJwtTemplatesTemplateIdMutationKey() {
  return ['jwt_templates', '/jwt_templates/{template_id}', 'PATCH'] as const
}

export function getPatchJwtTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jwt_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchJwtTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jwt_templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchJwtTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jwt_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jwt_templates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.jwt_templates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchJwtTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMachinesQueryKey(options?: Parameters<typeof client.machines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['machines', '/machines', keyArgs] as const
}

export function getMachinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.machines.get>>['error'], null>,
>(options?: Parameters<typeof client.machines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMachinesQueryKey>
  >({
    queryKey: getMachinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.machines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMachines<
  TData = Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.machines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.machines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMachinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMachines<
  TData = Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.machines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.machines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.machines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMachinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMachinesMutationKey() {
  return ['machines', '/machines', 'POST'] as const
}

export function getPostMachinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.machines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.machines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.machines.post>[0]
      options?: Parameters<typeof client.machines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMachinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMachines<
  TError = Exclude<Awaited<ReturnType<typeof client.machines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.machines.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.machines.post>[0]
          options?: Parameters<typeof client.machines.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMachinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMachinesMachineIdQueryKey(params: Parameters<typeof client.machines>[0]) {
  return ['machines', '/machines/{machine_id}', params] as const
}

export function getMachinesMachineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: Parameters<ReturnType<typeof client.machines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMachinesMachineIdQueryKey>
  >({
    queryKey: getMachinesMachineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .machines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMachinesMachineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesMachineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.machines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMachinesMachineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMachinesMachineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesMachineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.machines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMachinesMachineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMachinesMachineIdMutationKey() {
  return ['machines', '/machines/{machine_id}', 'DELETE'] as const
}

export function getDeleteMachinesMachineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.machines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.machines>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.machines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMachinesMachineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.machines>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.machines>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMachinesMachineIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMachinesMachineIdMutationKey() {
  return ['machines', '/machines/{machine_id}', 'PATCH'] as const
}

export function getPatchMachinesMachineIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.machines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.machines>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.machines>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMachinesMachineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMachinesMachineId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.machines>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.machines>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMachinesMachineIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMachinesMachineIdSecretKeyQueryKey(
  params: Parameters<typeof client.machines>[0],
) {
  return ['machines', '/machines/{machine_id}/secret_key', params] as const
}

export function getMachinesMachineIdSecretKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: Parameters<ReturnType<typeof client.machines>['secret_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMachinesMachineIdSecretKeyQueryKey>
  >({
    queryKey: getMachinesMachineIdSecretKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .machines(params)
        .secret_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMachinesMachineIdSecretKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesMachineIdSecretKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.machines>['secret_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMachinesMachineIdSecretKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMachinesMachineIdSecretKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMachinesMachineIdSecretKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.machines>['secret_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMachinesMachineIdSecretKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMachinesMachineIdSecretKeyRotateMutationKey() {
  return ['machines', '/machines/{machine_id}/secret_key/rotate', 'POST'] as const
}

export function getPostMachinesMachineIdSecretKeyRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.machines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMachinesMachineIdSecretKeyRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines(params).secret_key.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMachinesMachineIdSecretKeyRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.machines>['secret_key']['rotate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.machines>['secret_key']['rotate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMachinesMachineIdSecretKeyRotateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMachinesMachineIdScopesMutationKey() {
  return ['machines', '/machines/{machine_id}/scopes', 'POST'] as const
}

export function getPostMachinesMachineIdScopesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.machines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMachinesMachineIdScopesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines(params).scopes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMachinesMachineIdScopes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.machines>['scopes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.machines>['scopes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMachinesMachineIdScopesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMachinesMachineIdScopesOtherMachineIdMutationKey() {
  return ['machines', '/machines/{machine_id}/scopes/{other_machine_id}', 'DELETE'] as const
}

export function getDeleteMachinesMachineIdScopesOtherMachineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  params2: Parameters<ReturnType<typeof client.machines>['scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMachinesMachineIdScopesOtherMachineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.machines(params).scopes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMachinesMachineIdScopesOtherMachineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.machines>[0],
  params2: Parameters<ReturnType<typeof client.machines>['scopes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.machines>['scopes']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMachinesMachineIdScopesOtherMachineIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsQueryKey(options?: Parameters<typeof client.organizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations', keyArgs] as const
}

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options?: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.post>[0]
          options?: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdMutationKey() {
  return ['organizations', '/organizations/{organization_id}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsOrganizationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdMutationKey() {
  return ['organizations', '/organizations/{organization_id}', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationsOrganizationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdMetadataMutationKey() {
  return ['organizations', '/organizations/{organization_id}/metadata', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['metadata']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsOrganizationIdMetadataMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdMetadataMutationKey() {
  return ['organizations', '/organizations/{organization_id}/metadata', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationsOrganizationIdMetadataMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdLogoMutationKey() {
  return ['organizations', '/organizations/{organization_id}/logo', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['logo']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsOrganizationIdLogoMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdLogoMutationKey() {
  return ['organizations', '/organizations/{organization_id}/logo', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['logo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['logo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsOrganizationIdLogoMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdBillingSubscriptionQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id}/billing/subscription', params] as const
}

export function getOrganizationsOrganizationIdBillingSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['billing']['subscription']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdBillingSubscriptionQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdBillingSubscriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .billing.subscription.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdBillingSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdBillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['billing']['subscription']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdBillingSubscriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdBillingSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['billing']['subscription']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdBillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['billing']['subscription']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdBillingSubscriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdBillingCreditsQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organization_id}/billing/credits', params] as const
}

export function getOrganizationsOrganizationIdBillingCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdBillingCreditsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdBillingCreditsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .billing.credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdBillingCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdBillingCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdBillingCreditsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdBillingCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdBillingCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdBillingCreditsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdBillingCreditsMutationKey() {
  return ['organizations', '/organizations/{organization_id}/billing/credits', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdBillingCreditsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdBillingCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).billing.credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdBillingCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['billing']['credits']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['billing']['credits']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['billing']['credits']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdBillingCreditsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdInvitationsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/invitations', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdInvitationsMutationKey() {
  return ['organizations', '/organizations/{organization_id}/invitations', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdInvitationsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdInvitationsBulkMutationKey() {
  return ['organizations', '/organizations/{organization_id}/invitations/bulk', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdInvitationsBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['invitations']['bulk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInvitationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdInvitationsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['invitations']['bulk']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['invitations']['bulk']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['invitations']['bulk']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdInvitationsBulkMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdInvitationsPendingQueryKey(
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

export function getOrganizationsOrganizationIdInvitationsPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['pending']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInvitationsPendingQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInvitationsPendingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations.pending.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInvitationsPending<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['invitations']['pending']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsPendingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInvitationsPending<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['invitations']['pending']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['invitations']['pending']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsPendingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdInvitationsInvitationIdQueryKey(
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

export function getOrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInvitationsInvitationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInvitationsInvitationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInvitationsInvitationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['invitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/invitations/{invitation_id}/revoke',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations(params2)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['revoke']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrganizationsOrganizationIdInvitationsInvitationIdRevokeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationRolesQueryKey(
  options?: Parameters<typeof client.organization_roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_roles', '/organization_roles', keyArgs] as const
}

export function getOrganizationRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.get>>['error'], null>,
>(options?: Parameters<typeof client.organization_roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesQueryKey>
  >({
    queryKey: getOrganizationRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization_roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationRolesMutationKey() {
  return ['organization_roles', '/organization_roles', 'POST'] as const
}

export function getPostOrganizationRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization_roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization_roles.post>[0]
      options?: Parameters<typeof client.organization_roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_roles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization_roles.post>[0]
          options?: Parameters<typeof client.organization_roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationRolesOrganizationRoleIdQueryKey(
  params: Parameters<typeof client.organization_roles>[0],
) {
  return ['organization_roles', '/organization_roles/{organization_role_id}', params] as const
}

export function getOrganizationRolesOrganizationRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: Parameters<ReturnType<typeof client.organization_roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesOrganizationRoleIdQueryKey>
  >({
    queryKey: getOrganizationRolesOrganizationRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization_roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationRolesOrganizationRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesOrganizationRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationRolesOrganizationRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationRolesOrganizationRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesOrganizationRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationRolesOrganizationRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrganizationRolesOrganizationRoleIdMutationKey() {
  return ['organization_roles', '/organization_roles/{organization_role_id}', 'DELETE'] as const
}

export function getDeleteOrganizationRolesOrganizationRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organization_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationRolesOrganizationRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organization_roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationRolesOrganizationRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationRolesOrganizationRoleIdMutationKey() {
  return ['organization_roles', '/organization_roles/{organization_role_id}', 'PATCH'] as const
}

export function getPatchOrganizationRolesOrganizationRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organization_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organization_roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organization_roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationRolesOrganizationRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationRolesOrganizationRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organization_roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.organization_roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationRolesOrganizationRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationKey() {
  return [
    'organization_roles',
    '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    'POST',
  ] as const
}

export function getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organization_roles(params)
        .permissions(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationRolesOrganizationRoleIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationKey() {
  return [
    'organization_roles',
    '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organization_roles(params)
        .permissions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_roles>[0],
  params2: Parameters<ReturnType<typeof client.organization_roles>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organization_roles>['permissions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOrganizationRolesOrganizationRoleIdPermissionsPermissionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdMembershipsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/memberships', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdMembershipsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdMembershipsMutationKey() {
  return ['organizations', '/organizations/{organization_id}/memberships', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['memberships']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['memberships']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdMembershipsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdMembershipsUserIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsOrganizationIdMembershipsUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}',
    'PATCH',
  ] as const
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationsOrganizationIdMembershipsUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/memberships/{user_id}/metadata',
    'PATCH',
  ] as const
}

export function getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .memberships(params2)
        .metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['memberships']
              >['metadata']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['memberships']>['metadata']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchOrganizationsOrganizationIdMembershipsUserIdMetadataMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdDomainsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/domains', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdDomainsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdDomainsMutationKey() {
  return ['organizations', '/organizations/{organization_id}/domains', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['domains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['domains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdDomainsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdDomainsDomainIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/domains/{domain_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .domains(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdDomainsDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['domains']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsOrganizationIdDomainsDomainIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdDomainsDomainIdMutationKey() {
  return ['organizations', '/organizations/{organization_id}/domains/{domain_id}', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .domains(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdDomainsDomainId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['domains']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationsOrganizationIdDomainsDomainIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipMutationKey() {
  return [
    'organizations',
    '/organizations/{organization_id}/domains/{domain_id}/verify_ownership',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['domains']>['verify_ownership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .domains(params2)
        .verify_ownership.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationDomainsQueryKey(
  options?: Parameters<typeof client.organization_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_domains', '/organization_domains', keyArgs] as const
}

export function getOrganizationDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_domains.get>>['error'], null>,
>(options?: Parameters<typeof client.organization_domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization_domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationDomainsQueryKey>
  >({
    queryKey: getOrganizationDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProxyChecksMutationKey() {
  return ['proxy_checks', '/proxy_checks', 'POST'] as const
}

export function getPostProxyChecksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy_checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proxy_checks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.proxy_checks.post>[0]
      options?: Parameters<typeof client.proxy_checks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProxyChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy_checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProxyChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy_checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.proxy_checks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.proxy_checks.post>[0]
          options?: Parameters<typeof client.proxy_checks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProxyChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRedirectUrlsQueryKey(options?: Parameters<typeof client.redirect_urls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['redirect_urls', '/redirect_urls', keyArgs] as const
}

export function getRedirectUrlsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.get>>['error'], null>,
>(options?: Parameters<typeof client.redirect_urls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRedirectUrlsQueryKey>
  >({
    queryKey: getRedirectUrlsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.redirect_urls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRedirectUrls<
  TData = Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectUrlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redirect_urls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRedirectUrlsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedirectUrls<
  TData = Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.redirect_urls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectUrlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redirect_urls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRedirectUrlsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRedirectUrlsMutationKey() {
  return ['redirect_urls', '/redirect_urls', 'POST'] as const
}

export function getPostRedirectUrlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.redirect_urls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.redirect_urls.post>[0]
      options?: Parameters<typeof client.redirect_urls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedirectUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redirect_urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRedirectUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.redirect_urls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.redirect_urls.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.redirect_urls.post>[0]
          options?: Parameters<typeof client.redirect_urls.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRedirectUrlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRedirectUrlsIdQueryKey(params: Parameters<typeof client.redirect_urls>[0]) {
  return ['redirect_urls', '/redirect_urls/{id}', params] as const
}

export function getRedirectUrlsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: Parameters<ReturnType<typeof client.redirect_urls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRedirectUrlsIdQueryKey>
  >({
    queryKey: getRedirectUrlsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .redirect_urls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRedirectUrlsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectUrlsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redirect_urls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRedirectUrlsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedirectUrlsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedirectUrlsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redirect_urls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRedirectUrlsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRedirectUrlsIdMutationKey() {
  return ['redirect_urls', '/redirect_urls/{id}', 'DELETE'] as const
}

export function getDeleteRedirectUrlsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.redirect_urls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRedirectUrlsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redirect_urls(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRedirectUrlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.redirect_urls>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redirect_urls>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.redirect_urls>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRedirectUrlsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignInTokensMutationKey() {
  return ['sign_in_tokens', '/sign_in_tokens', 'POST'] as const
}

export function getPostSignInTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_in_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sign_in_tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sign_in_tokens.post>[0]
      options?: Parameters<typeof client.sign_in_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignInTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_in_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignInTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.sign_in_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sign_in_tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sign_in_tokens.post>[0]
          options?: Parameters<typeof client.sign_in_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignInTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignInTokensSignInTokenIdRevokeMutationKey() {
  return ['sign_in_tokens', '/sign_in_tokens/{sign_in_token_id}/revoke', 'POST'] as const
}

export function getPostSignInTokensSignInTokenIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sign_in_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignInTokensSignInTokenIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_in_tokens(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignInTokensSignInTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sign_in_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sign_in_tokens>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignInTokensSignInTokenIdRevokeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSignUpsIdQueryKey(params: Parameters<typeof client.sign_ups>[0]) {
  return ['sign_ups', '/sign_ups/{id}', params] as const
}

export function getSignUpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: Parameters<ReturnType<typeof client.sign_ups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignUpsIdQueryKey>
  >({
    queryKey: getSignUpsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sign_ups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignUpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignUpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_ups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignUpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignUpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_ups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignUpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sign_ups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignUpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSignUpsIdMutationKey() {
  return ['sign_ups', '/sign_ups/{id}', 'PATCH'] as const
}

export function getPatchSignUpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sign_ups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sign_ups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sign_ups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSignUpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sign_ups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSignUpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sign_ups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sign_ups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sign_ups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sign_ups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSignUpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthApplicationsQueryKey(
  options?: Parameters<typeof client.oauth_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth_applications', '/oauth_applications', keyArgs] as const
}

export function getOauthApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth_applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthApplicationsQueryKey>
  >({
    queryKey: getOauthApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth_applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauthApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth_applications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth_applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauthApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauthApplicationsMutationKey() {
  return ['oauth_applications', '/oauth_applications', 'POST'] as const
}

export function getPostOauthApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth_applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth_applications.post>[0]
      options?: Parameters<typeof client.oauth_applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth_applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth_applications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth_applications.post>[0]
          options?: Parameters<typeof client.oauth_applications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthApplicationsOauthApplicationIdQueryKey(
  params: Parameters<typeof client.oauth_applications>[0],
) {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', params] as const
}

export function getOauthApplicationsOauthApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: Parameters<ReturnType<typeof client.oauth_applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthApplicationsOauthApplicationIdQueryKey>
  >({
    queryKey: getOauthApplicationsOauthApplicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .oauth_applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOauthApplicationsOauthApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthApplicationsOauthApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth_applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOauthApplicationsOauthApplicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOauthApplicationsOauthApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthApplicationsOauthApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth_applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOauthApplicationsOauthApplicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOauthApplicationsOauthApplicationIdMutationKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', 'DELETE'] as const
}

export function getDeleteOauthApplicationsOauthApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth_applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOauthApplicationsOauthApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth_applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.oauth_applications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOauthApplicationsOauthApplicationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOauthApplicationsOauthApplicationIdMutationKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}', 'PATCH'] as const
}

export function getPatchOauthApplicationsOauthApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth_applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOauthApplicationsOauthApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth_applications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOauthApplicationsOauthApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.oauth_applications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOauthApplicationsOauthApplicationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOauthApplicationsOauthApplicationIdLogoMutationKey() {
  return ['oauth_applications', '/oauth_applications/{oauth_application_id}/logo', 'PUT'] as const
}

export function getPutOauthApplicationsOauthApplicationIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth_applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOauthApplicationsOauthApplicationIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth_applications(params).logo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOauthApplicationsOauthApplicationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['logo']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[0]
          options?: Parameters<ReturnType<typeof client.oauth_applications>['logo']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOauthApplicationsOauthApplicationIdLogoMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthApplicationsOauthApplicationIdRotateSecretMutationKey() {
  return [
    'oauth_applications',
    '/oauth_applications/{oauth_application_id}/rotate_secret',
    'POST',
  ] as const
}

export function getPostOauthApplicationsOauthApplicationIdRotateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth_applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>[0]
      options?: Parameters<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthApplicationsOauthApplicationIdRotateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .oauth_applications(params)
        .rotate_secret.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthApplicationsOauthApplicationIdRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.oauth_applications>['rotate_secret']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.oauth_applications>['rotate_secret']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthApplicationsOauthApplicationIdRotateSecretMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthApplicationsOauthApplicationIdRevokeTokenMutationKey() {
  return [
    'oauth_applications',
    '/oauth_applications/{oauth_application_id}/revoke_token',
    'POST',
  ] as const
}

export function getPostOauthApplicationsOauthApplicationIdRevokeTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth_applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthApplicationsOauthApplicationIdRevokeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .oauth_applications(params)
        .revoke_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthApplicationsOauthApplicationIdRevokeToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth_applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.oauth_applications>['revoke_token']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.oauth_applications>['revoke_token']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthApplicationsOauthApplicationIdRevokeTokenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSamlConnectionsQueryKey(
  options?: Parameters<typeof client.saml_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saml_connections', '/saml_connections', keyArgs] as const
}

export function getSamlConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.saml_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSamlConnectionsQueryKey>
  >({
    queryKey: getSamlConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saml_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSamlConnections<
  TData = Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSamlConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saml_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSamlConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSamlConnections<
  TData = Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saml_connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSamlConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saml_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSamlConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSamlConnectionsMutationKey() {
  return ['saml_connections', '/saml_connections', 'POST'] as const
}

export function getPostSamlConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saml_connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saml_connections.post>[0]
      options?: Parameters<typeof client.saml_connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSamlConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saml_connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSamlConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.saml_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.saml_connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.saml_connections.post>[0]
          options?: Parameters<typeof client.saml_connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSamlConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSamlConnectionsSamlConnectionIdQueryKey(
  params: Parameters<typeof client.saml_connections>[0],
) {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', params] as const
}

export function getSamlConnectionsSamlConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: Parameters<ReturnType<typeof client.saml_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSamlConnectionsSamlConnectionIdQueryKey>
  >({
    queryKey: getSamlConnectionsSamlConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .saml_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSamlConnectionsSamlConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamlConnectionsSamlConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saml_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSamlConnectionsSamlConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSamlConnectionsSamlConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saml_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamlConnectionsSamlConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saml_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSamlConnectionsSamlConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSamlConnectionsSamlConnectionIdMutationKey() {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', 'DELETE'] as const
}

export function getDeleteSamlConnectionsSamlConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saml_connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSamlConnectionsSamlConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saml_connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saml_connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.saml_connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSamlConnectionsSamlConnectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSamlConnectionsSamlConnectionIdMutationKey() {
  return ['saml_connections', '/saml_connections/{saml_connection_id}', 'PATCH'] as const
}

export function getPatchSamlConnectionsSamlConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saml_connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.saml_connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.saml_connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSamlConnectionsSamlConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saml_connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSamlConnectionsSamlConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saml_connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saml_connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.saml_connections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.saml_connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSamlConnectionsSamlConnectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnterpriseConnectionsQueryKey(
  options?: Parameters<typeof client.enterprise_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enterprise_connections', '/enterprise_connections', keyArgs] as const
}

export function getEnterpriseConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.enterprise_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.enterprise_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.enterprise_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnterpriseConnectionsQueryKey>
  >({
    queryKey: getEnterpriseConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.enterprise_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnterpriseConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.enterprise_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise_connections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.enterprise_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnterpriseConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnterpriseConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.enterprise_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise_connections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.enterprise_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnterpriseConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnterpriseConnectionsMutationKey() {
  return ['enterprise_connections', '/enterprise_connections', 'POST'] as const
}

export function getPostEnterpriseConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enterprise_connections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enterprise_connections.post>[0]
      options?: Parameters<typeof client.enterprise_connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise_connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise_connections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enterprise_connections.post>[0]
          options?: Parameters<typeof client.enterprise_connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnterpriseConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnterpriseConnectionsEnterpriseConnectionIdQueryKey(
  params: Parameters<typeof client.enterprise_connections>[0],
) {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    params,
  ] as const
}

export function getEnterpriseConnectionsEnterpriseConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: Parameters<ReturnType<typeof client.enterprise_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdQueryKey>
  >({
    queryKey: getEnterpriseConnectionsEnterpriseConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprise_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnterpriseConnectionsEnterpriseConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnterpriseConnectionsEnterpriseConnectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnterpriseConnectionsEnterpriseConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnterpriseConnectionsEnterpriseConnectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEnterpriseConnectionsEnterpriseConnectionIdMutationKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    'DELETE',
  ] as const
}

export function getDeleteEnterpriseConnectionsEnterpriseConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enterprise_connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnterpriseConnectionsEnterpriseConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise_connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.enterprise_connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnterpriseConnectionsEnterpriseConnectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEnterpriseConnectionsEnterpriseConnectionIdMutationKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}',
    'PATCH',
  ] as const
}

export function getPatchEnterpriseConnectionsEnterpriseConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enterprise_connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnterpriseConnectionsEnterpriseConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise_connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnterpriseConnectionsEnterpriseConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.enterprise_connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEnterpriseConnectionsEnterpriseConnectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryKey(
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

export function getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryKey>
  >({
    queryKey: getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enterprise_connections(params)
        .test_runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnterpriseConnectionsEnterpriseConnectionIdTestRunsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsMutationKey() {
  return [
    'enterprise_connections',
    '/enterprise_connections/{enterprise_connection_id}/test_runs',
    'POST',
  ] as const
}

export function getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.enterprise_connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .enterprise_connections(params)
        .test_runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseConnectionsEnterpriseConnectionIdTestRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.enterprise_connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.enterprise_connections>['test_runs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.enterprise_connections>['test_runs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.enterprise_connections>['test_runs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostEnterpriseConnectionsEnterpriseConnectionIdTestRunsMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestingTokensMutationKey() {
  return ['testing_tokens', '/testing_tokens', 'POST'] as const
}

export function getPostTestingTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testing_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.testing_tokens.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.testing_tokens.post>[0]
      options?: Parameters<typeof client.testing_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestingTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testing_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestingTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.testing_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.testing_tokens.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.testing_tokens.post>[0]
          options?: Parameters<typeof client.testing_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTestingTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationMembershipsQueryKey(
  options?: Parameters<typeof client.organization_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_memberships', '/organization_memberships', keyArgs] as const
}

export function getOrganizationMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.organization_memberships.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization_memberships.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationMembershipsQueryKey>
  >({
    queryKey: getOrganizationMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWaitlistEntriesQueryKey(
  options?: Parameters<typeof client.waitlist_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitlist_entries', '/waitlist_entries', keyArgs] as const
}

export function getWaitlistEntriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.get>>['error'], null>,
>(options?: Parameters<typeof client.waitlist_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWaitlistEntriesQueryKey>
  >({
    queryKey: getWaitlistEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.waitlist_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWaitlistEntries<
  TData = Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWaitlistEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.waitlist_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWaitlistEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWaitlistEntries<
  TData = Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.waitlist_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWaitlistEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.waitlist_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWaitlistEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWaitlistEntriesMutationKey() {
  return ['waitlist_entries', '/waitlist_entries', 'POST'] as const
}

export function getPostWaitlistEntriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.waitlist_entries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.waitlist_entries.post>[0]
      options?: Parameters<typeof client.waitlist_entries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWaitlistEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.waitlist_entries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWaitlistEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.waitlist_entries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.waitlist_entries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.waitlist_entries.post>[0]
          options?: Parameters<typeof client.waitlist_entries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWaitlistEntriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWaitlistEntriesWaitlistEntryIdMutationKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}', 'DELETE'] as const
}

export function getDeleteWaitlistEntriesWaitlistEntryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.waitlist_entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWaitlistEntriesWaitlistEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.waitlist_entries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWaitlistEntriesWaitlistEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.waitlist_entries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWaitlistEntriesWaitlistEntryIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWaitlistEntriesWaitlistEntryIdInviteMutationKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}/invite', 'POST'] as const
}

export function getPostWaitlistEntriesWaitlistEntryIdInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.waitlist_entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWaitlistEntriesWaitlistEntryIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.waitlist_entries(params).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWaitlistEntriesWaitlistEntryIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.waitlist_entries>['invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWaitlistEntriesWaitlistEntryIdInviteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWaitlistEntriesWaitlistEntryIdRejectMutationKey() {
  return ['waitlist_entries', '/waitlist_entries/{waitlist_entry_id}/reject', 'POST'] as const
}

export function getPostWaitlistEntriesWaitlistEntryIdRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.waitlist_entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWaitlistEntriesWaitlistEntryIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.waitlist_entries(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWaitlistEntriesWaitlistEntryIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.waitlist_entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.waitlist_entries>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.waitlist_entries>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWaitlistEntriesWaitlistEntryIdRejectMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommercePlansQueryKey(
  options?: Parameters<typeof client.commerce.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/plans', keyArgs] as const
}

export function getCommercePlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commerce.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.commerce.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePlansQueryKey>
  >({
    queryKey: getCommercePlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePlans<
  TData = Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commerce.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commerce.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommercePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommercePlans<
  TData = Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commerce.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commerce.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commerce.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommercePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommerceSubscriptionItemsQueryKey(
  options?: Parameters<typeof client.commerce.subscription_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/subscription_items', keyArgs] as const
}

export function getCommerceSubscriptionItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.commerce.subscription_items.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommerceSubscriptionItemsQueryKey>
  >({
    queryKey: getCommerceSubscriptionItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce.subscription_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommerceSubscriptionItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommerceSubscriptionItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commerce.subscription_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommerceSubscriptionItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommerceSubscriptionItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.commerce.subscription_items.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.commerce.subscription_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommerceSubscriptionItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commerce.subscription_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommerceSubscriptionItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCommerceSubscriptionItemsSubscriptionItemIdMutationKey() {
  return ['commerce', '/commerce/subscription_items/{subscription_item_id}', 'DELETE'] as const
}

export function getDeleteCommerceSubscriptionItemsSubscriptionItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.commerce.subscription_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommerceSubscriptionItemsSubscriptionItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce.subscription_items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommerceSubscriptionItemsSubscriptionItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.commerce.subscription_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.commerce.subscription_items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.commerce.subscription_items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommerceSubscriptionItemsSubscriptionItemIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialMutationKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/extend_free_trial',
    'POST',
  ] as const
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.subscription_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing
        .subscription_items(params)
        .extend_free_trial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.billing.subscription_items>['extend_free_trial']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrialMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionMutationKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/price_transition',
    'POST',
  ] as const
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['price_transition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.subscription_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['price_transition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing
        .subscription_items(params)
        .price_transition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdPriceTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['price_transition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.billing.subscription_items>['price_transition']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBillingSubscriptionItemsSubscriptionItemIdPriceTransitionMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsMutationKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/discounts',
    'POST',
  ] as const
}

export function getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.subscription_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.billing.subscription_items>['discounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing
        .subscription_items(params)
        .discounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingSubscriptionItemsSubscriptionItemIdDiscounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.billing.subscription_items>['discounts']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.billing.subscription_items>['discounts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBillingSubscriptionItemsSubscriptionItemIdDiscountsMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdMutationKey() {
  return [
    'billing',
    '/billing/subscription_items/{subscription_item_id}/discounts/{discount_id}',
    'DELETE',
  ] as const
}

export function getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  params2: Parameters<ReturnType<typeof client.billing.subscription_items>['discounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing
        .subscription_items(params)
        .discounts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.subscription_items>[0],
  params2: Parameters<ReturnType<typeof client.billing.subscription_items>['discounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.billing.subscription_items>['discounts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.billing.subscription_items>['discounts']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationPermissionsQueryKey(
  options?: Parameters<typeof client.organization_permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization_permissions', '/organization_permissions', keyArgs] as const
}

export function getOrganizationPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.organization_permissions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization_permissions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationPermissionsQueryKey>
  >({
    queryKey: getOrganizationPermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization_permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization_permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization_permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationPermissionsMutationKey() {
  return ['organization_permissions', '/organization_permissions', 'POST'] as const
}

export function getPostOrganizationPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization_permissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization_permissions.post>[0]
      options?: Parameters<typeof client.organization_permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization_permissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization_permissions.post>[0]
          options?: Parameters<typeof client.organization_permissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationPermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationPermissionsPermissionIdQueryKey(
  params: Parameters<typeof client.organization_permissions>[0],
) {
  return ['organization_permissions', '/organization_permissions/{permission_id}', params] as const
}

export function getOrganizationPermissionsPermissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: Parameters<ReturnType<typeof client.organization_permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationPermissionsPermissionIdQueryKey>
  >({
    queryKey: getOrganizationPermissionsPermissionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization_permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationPermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationPermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationPermissionsPermissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationPermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationPermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationPermissionsPermissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrganizationPermissionsPermissionIdMutationKey() {
  return [
    'organization_permissions',
    '/organization_permissions/{permission_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organization_permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_permissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organization_permissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationPermissionsPermissionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationPermissionsPermissionIdMutationKey() {
  return ['organization_permissions', '/organization_permissions/{permission_id}', 'PATCH'] as const
}

export function getPatchOrganizationPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organization_permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_permissions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationPermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organization_permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_permissions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.organization_permissions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationPermissionsPermissionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoleSetsQueryKey(options?: Parameters<typeof client.role_sets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['role_sets', '/role_sets', keyArgs] as const
}

export function getRoleSetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.get>>['error'], null>,
>(options?: Parameters<typeof client.role_sets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoleSetsQueryKey>
  >({
    queryKey: getRoleSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.role_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoleSets<
  TData = Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoleSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.role_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoleSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoleSets<
  TData = Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.role_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoleSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.role_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoleSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRoleSetsMutationKey() {
  return ['role_sets', '/role_sets', 'POST'] as const
}

export function getPostRoleSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.role_sets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.role_sets.post>[0]
      options?: Parameters<typeof client.role_sets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.role_sets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleSets<
  TError = Exclude<Awaited<ReturnType<typeof client.role_sets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.role_sets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.role_sets.post>[0]
          options?: Parameters<typeof client.role_sets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoleSetsRoleSetKeyOrIdQueryKey(params: Parameters<typeof client.role_sets>[0]) {
  return ['role_sets', '/role_sets/{role_set_key_or_id}', params] as const
}

export function getRoleSetsRoleSetKeyOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: Parameters<ReturnType<typeof client.role_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoleSetsRoleSetKeyOrIdQueryKey>
  >({
    queryKey: getRoleSetsRoleSetKeyOrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .role_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRoleSetsRoleSetKeyOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleSetsRoleSetKeyOrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.role_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoleSetsRoleSetKeyOrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoleSetsRoleSetKeyOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleSetsRoleSetKeyOrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.role_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoleSetsRoleSetKeyOrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchRoleSetsRoleSetKeyOrIdMutationKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}', 'PATCH'] as const
}

export function getPatchRoleSetsRoleSetKeyOrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.role_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.role_sets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.role_sets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoleSetsRoleSetKeyOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.role_sets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoleSetsRoleSetKeyOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.role_sets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.role_sets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoleSetsRoleSetKeyOrIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoleSetsRoleSetKeyOrIdReplaceMutationKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/replace', 'POST'] as const
}

export function getPostRoleSetsRoleSetKeyOrIdReplaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.role_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[0]
      options?: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleSetsRoleSetKeyOrIdReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.role_sets(params).replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleSetsRoleSetKeyOrIdReplace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['replace']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[0]
          options?: Parameters<ReturnType<typeof client.role_sets>['replace']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleSetsRoleSetKeyOrIdReplaceMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoleSetsRoleSetKeyOrIdRolesMutationKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/roles', 'POST'] as const
}

export function getPostRoleSetsRoleSetKeyOrIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.role_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleSetsRoleSetKeyOrIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.role_sets(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleSetsRoleSetKeyOrIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.role_sets>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleSetsRoleSetKeyOrIdRolesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoleSetsRoleSetKeyOrIdRolesReplaceMutationKey() {
  return ['role_sets', '/role_sets/{role_set_key_or_id}/roles/replace', 'POST'] as const
}

export function getPostRoleSetsRoleSetKeyOrIdRolesReplaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.role_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[0]
      options?: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleSetsRoleSetKeyOrIdRolesReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.role_sets(params).roles.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleSetsRoleSetKeyOrIdRolesReplace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.role_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.role_sets>['roles']['replace']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[0]
          options?: Parameters<ReturnType<typeof client.role_sets>['roles']['replace']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleSetsRoleSetKeyOrIdRolesReplaceMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogsQueryKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsSchemasQueryKey(options: Parameters<typeof client.logs.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/schemas', keyArgs] as const
}

export function getLogsSchemasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.schemas.get>>['error'], null>,
>(options: Parameters<typeof client.logs.schemas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsSchemasQueryKey>
  >({
    queryKey: getLogsSchemasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.schemas.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.schemas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLogsSchemasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.schemas.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.schemas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLogsSchemasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsTypesQueryKey() {
  return ['logs', '/logs/types'] as const
}

export function getLogsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.types.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsTypesQueryKey>
  >({
    queryKey: getLogsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsGroupsGroupIdEventsQueryKey(
  params: Parameters<typeof client.logs.groups>[0],
  options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/groups/{group_id}/events', params, keyArgs] as const
}

export function getLogsGroupsGroupIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.groups>[0],
  options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsGroupsGroupIdEventsQueryKey>
  >({
    queryKey: getLogsGroupsGroupIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs
        .groups(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsGroupsGroupIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsGroupsGroupIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLogsGroupsGroupIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLogsGroupsGroupIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.groups>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsGroupsGroupIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.groups>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLogsGroupsGroupIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLogsEventTimeAndIdQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{event_time_and_id}', params] as const
}

export function getLogsEventTimeAndIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsEventTimeAndIdQueryKey>
  >({
    queryKey: getLogsEventTimeAndIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsEventTimeAndId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsEventTimeAndIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsEventTimeAndIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsEventTimeAndId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsEventTimeAndIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsEventTimeAndIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminPortalLinkTokensMutationKey() {
  return ['admin_portal_link_tokens', '/admin_portal_link_tokens', 'POST'] as const
}

export function getPostAdminPortalLinkTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin_portal_link_tokens.post>[0]
      options?: Parameters<typeof client.admin_portal_link_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPortalLinkTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin_portal_link_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminPortalLinkTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin_portal_link_tokens.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin_portal_link_tokens.post>[0]
          options?: Parameters<typeof client.admin_portal_link_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminPortalLinkTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeMutationKey() {
  return [
    'admin_portal_link_tokens',
    '/admin_portal_link_tokens/{adminPortalLinkTokenID}/revoke',
    'POST',
  ] as const
}

export function getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin_portal_link_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .admin_portal_link_tokens(params)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin_portal_link_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin_portal_link_tokens>['revoke']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminPortalLinkTokensAdminPortalLinkTokenIDRevokeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysQueryKey(options: Parameters<typeof client.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_keys', '/api_keys', keyArgs] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options: Parameters<typeof client.api_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_keys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiKeysMutationKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api_keys.post>[0]
          options?: Parameters<typeof client.api_keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysApiKeyIDQueryKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{apiKeyID}', params] as const
}

export function getApiKeysApiKeyIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysApiKeyIDQueryKey>
  >({
    queryKey: getApiKeysApiKeyIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeysApiKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysApiKeyIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeysApiKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysApiKeyIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiKeysApiKeyIDMutationKey() {
  return ['api_keys', '/api_keys/{apiKeyID}', 'DELETE'] as const
}

export function getDeleteApiKeysApiKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysApiKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiKeysApiKeyIDMutationKey() {
  return ['api_keys', '/api_keys/{apiKeyID}', 'PATCH'] as const
}

export function getPatchApiKeysApiKeyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeysApiKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiKeysApiKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysApiKeyIDSecretQueryKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{apiKeyID}/secret', params] as const
}

export function getApiKeysApiKeyIDSecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: Parameters<ReturnType<typeof client.api_keys>['secret']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysApiKeyIDSecretQueryKey>
  >({
    queryKey: getApiKeysApiKeyIDSecretQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_keys(params)
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeysApiKeyIDSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIDSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiKeysApiKeyIDSecretQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiKeysApiKeyIDSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIDSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiKeysApiKeyIDSecretQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiKeysApiKeyIDRevokeMutationKey() {
  return ['api_keys', '/api_keys/{apiKeyID}/revoke', 'POST'] as const
}

export function getPostApiKeysApiKeyIDRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysApiKeyIDRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeysApiKeyIDRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysApiKeyIDRevokeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiKeysVerifyMutationKey() {
  return ['api_keys', '/api_keys/verify', 'POST'] as const
}

export function getPostApiKeysVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_keys.verify.post>[0]
      options?: Parameters<typeof client.api_keys.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeysVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api_keys.verify.post>[0]
          options?: Parameters<typeof client.api_keys.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getM2mTokensQueryKey(options: Parameters<typeof client.m2m_tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['m2m_tokens', '/m2m_tokens', keyArgs] as const
}

export function getM2mTokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.get>>['error'], null>,
>(options: Parameters<typeof client.m2m_tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getM2mTokensQueryKey>
  >({
    queryKey: getM2mTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.m2m_tokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useM2mTokens<
  TData = Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getM2mTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.m2m_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getM2mTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseM2mTokens<
  TData = Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.m2m_tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getM2mTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.m2m_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getM2mTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostM2mTokensMutationKey() {
  return ['m2m_tokens', '/m2m_tokens', 'POST'] as const
}

export function getPostM2mTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.m2m_tokens.post>[0]
      options?: Parameters<typeof client.m2m_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostM2mTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.m2m_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostM2mTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.m2m_tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.m2m_tokens.post>[0]
          options?: Parameters<typeof client.m2m_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostM2mTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostM2mTokensM2mTokenIdRevokeMutationKey() {
  return ['m2m_tokens', '/m2m_tokens/{m2m_token_id}/revoke', 'POST'] as const
}

export function getPostM2mTokensM2mTokenIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.m2m_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostM2mTokensM2mTokenIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.m2m_tokens(params).revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostM2mTokensM2mTokenIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.m2m_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.m2m_tokens>['revoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.m2m_tokens>['revoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostM2mTokensM2mTokenIdRevokeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostM2mTokensVerifyMutationKey() {
  return ['m2m_tokens', '/m2m_tokens/verify', 'POST'] as const
}

export function getPostM2mTokensVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.m2m_tokens.verify.post>[0]
      options?: Parameters<typeof client.m2m_tokens.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostM2mTokensVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.m2m_tokens.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostM2mTokensVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.m2m_tokens.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.m2m_tokens.verify.post>[0]
          options?: Parameters<typeof client.m2m_tokens.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostM2mTokensVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthApplicationsAccessTokensVerifyMutationKey() {
  return ['oauth_applications', '/oauth_applications/access_tokens/verify', 'POST'] as const
}

export function getPostOauthApplicationsAccessTokensVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[0]
      options?: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthApplicationsAccessTokensVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth_applications.access_tokens.verify.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthApplicationsAccessTokensVerify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth_applications.access_tokens.verify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[0]
          options?: Parameters<typeof client.oauth_applications.access_tokens.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthApplicationsAccessTokensVerifyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
