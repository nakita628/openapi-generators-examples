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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAgentRunnersKey() {
  return ['agent_runners'] as const
}

export function getAiGatewayKey() {
  return ['ai-gateway'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getBuildsKey() {
  return ['builds'] as const
}

export function getDeployKeysKey() {
  return ['deploy_keys'] as const
}

export function getDeploysKey() {
  return ['deploys'] as const
}

export function getDnsZonesKey() {
  return ['dns_zones'] as const
}

export function getFormsKey() {
  return ['forms'] as const
}

export function getHooksKey() {
  return ['hooks'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPurgeKey() {
  return ['purge'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getSubmissionsKey() {
  return ['submissions'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getAccountIdKey() {
  return ['{account_id}'] as const
}

export function getAccountSlugKey() {
  return ['{account_slug}'] as const
}

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesMutationKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function getPostSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sites.post>[0]
          options?: Parameters<typeof client.sites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}', params] as const
}

export function getSitesSiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdQueryKey>
  >({
    queryKey: getSitesSiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSitesSiteIdMutationKey() {
  return ['sites', '/sites/{site_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSitesSiteIdMutationKey() {
  return ['sites', '/sites/{site_id}', 'PATCH'] as const
}

export function getPatchSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdSslQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/ssl', params] as const
}

export function getSitesSiteIdSslQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['ssl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdSslQueryKey>
  >({
    queryKey: getSitesSiteIdSslQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .ssl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdSsl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSslQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['ssl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdSslQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdSsl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSslQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['ssl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdSslQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesSiteIdSslMutationKey() {
  return ['sites', '/sites/{site_id}/ssl', 'POST'] as const
}

export function getPostSitesSiteIdSslMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['ssl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['ssl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdSslMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).ssl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdSsl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['ssl']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['ssl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdSslMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdSslCertificatesQueryKey(
  params: Parameters<typeof client.sites>[0],
  options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/ssl/certificates', params, keyArgs] as const
}

export function getSitesSiteIdSslCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdSslCertificatesQueryKey>
  >({
    queryKey: getSitesSiteIdSslCertificatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .ssl.certificates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdSslCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSslCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSitesSiteIdSslCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdSslCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSslCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSitesSiteIdSslCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdEnvQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{account_id}/env', params, keyArgs] as const
}

export function getAccountsAccountIdEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdEnvQueryKey>
  >({
    queryKey: getAccountsAccountIdEnvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdEnvMutationKey() {
  return ['accounts', '/accounts/{account_id}/env', 'POST'] as const
}

export function getPostAccountsAccountIdEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['env']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['env']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).env.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['env']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['env']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdEnvMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1SitesSiteIdEnvQueryKey(
  params: Parameters<typeof client.api.v1.sites>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sites/{site_id}/env', params, keyArgs] as const
}

export function getApiV1SitesSiteIdEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sites>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SitesSiteIdEnvQueryKey>
  >({
    queryKey: getApiV1SitesSiteIdEnvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .sites(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SitesSiteIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SitesSiteIdEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SitesSiteIdEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SitesSiteIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SitesSiteIdEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SitesSiteIdEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdEnvKeyQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{account_id}/env/{key}', params, params2, keyArgs] as const
}

export function getAccountsAccountIdEnvKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdEnvKeyQueryKey>
  >({
    queryKey: getAccountsAccountIdEnvKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .env(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdEnvKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdEnvKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdEnvKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdEnvKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdEnvKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdEnvKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdEnvKeyMutationKey() {
  return ['accounts', '/accounts/{account_id}/env/{key}', 'PUT'] as const
}

export function getPutAccountsAccountIdEnvKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdEnvKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).env(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdEnvKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdEnvKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountsAccountIdEnvKeyMutationKey() {
  return ['accounts', '/accounts/{account_id}/env/{key}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdEnvKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdEnvKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).env(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdEnvKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdEnvKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountsAccountIdEnvKeyMutationKey() {
  return ['accounts', '/accounts/{account_id}/env/{key}', 'PATCH'] as const
}

export function getPatchAccountsAccountIdEnvKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdEnvKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).env(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdEnvKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdEnvKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountsAccountIdEnvKeyValueIdMutationKey() {
  return ['accounts', '/accounts/{account_id}/env/{key}/value/{id}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdEnvKeyValueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdEnvKeyValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .env(params2)
        .value(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdEnvKeyValueId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['env']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdEnvKeyValueIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdFunctionsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/functions', params, keyArgs] as const
}

export function getSitesSiteIdFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdFunctionsQueryKey>
  >({
    queryKey: getSitesSiteIdFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdFormsQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/forms', params] as const
}

export function getSitesSiteIdFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['forms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdFormsQueryKey>
  >({
    queryKey: getSitesSiteIdFormsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .forms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdFormsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdFormsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSitesSiteIdFormsFormIdMutationKey() {
  return ['sites', '/sites/{site_id}/forms/{form_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdFormsFormIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['forms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdFormsFormIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).forms(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdFormsFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['forms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['forms']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdFormsFormIdMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdSubmissionsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/submissions', params, keyArgs] as const
}

export function getSitesSiteIdSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdSubmissionsQueryKey>
  >({
    queryKey: getSitesSiteIdSubmissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdFilesQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/files', params] as const
}

export function getSitesSiteIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdFilesQueryKey>
  >({
    queryKey: getSitesSiteIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSiteIdAssetsQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/assets', params] as const
}

export function getSitesSiteIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdAssetsQueryKey>
  >({
    queryKey: getSitesSiteIdAssetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdAssetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdAssetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesSiteIdAssetsMutationKey() {
  return ['sites', '/sites/{site_id}/assets', 'POST'] as const
}

export function getPostSitesSiteIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['assets']['post']>[0]
      options: Parameters<ReturnType<typeof client.sites>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['assets']['post']>[0]
          options: Parameters<ReturnType<typeof client.sites>['assets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdAssetsAssetIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
) {
  return ['sites', '/sites/{site_id}/assets/{asset_id}', params, params2] as const
}

export function getSitesSiteIdAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdAssetsAssetIdQueryKey>
  >({
    queryKey: getSitesSiteIdAssetsAssetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .assets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdAssetsAssetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdAssetsAssetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdAssetsAssetIdMutationKey() {
  return ['sites', '/sites/{site_id}/assets/{asset_id}', 'PUT'] as const
}

export function getPutSitesSiteIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).assets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdAssetsAssetIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdAssetsAssetIdMutationKey() {
  return ['sites', '/sites/{site_id}/assets/{asset_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).assets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdAssetsAssetIdMutationOptions<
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

export function getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
) {
  return ['sites', '/sites/{site_id}/assets/{asset_id}/public_signature', params, params2] as const
}

export function getSitesSiteIdAssetsAssetIdPublicSignatureQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey>
  >({
    queryKey: getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .assets(params2)
        .public_signature.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdAssetsAssetIdPublicSignature<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdAssetsAssetIdPublicSignatureQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdAssetsAssetIdPublicSignature<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['assets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdAssetsAssetIdPublicSignatureQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdFilesFilePathQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['files']>[0],
) {
  return ['sites', '/sites/{site_id}/files/{file_path}', params, params2] as const
}

export function getSitesSiteIdFilesFilePathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdFilesFilePathQueryKey>
  >({
    queryKey: getSitesSiteIdFilesFilePathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdFilesFilePath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFilesFilePathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdFilesFilePathQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdFilesFilePath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdFilesFilePathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdFilesFilePathQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPurgeMutationKey() {
  return ['purge', '/purge', 'POST'] as const
}

export function getPostPurgeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.purge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.purge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.purge.post>[0]
      options?: Parameters<typeof client.purge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPurge<
  TError = Exclude<Awaited<ReturnType<typeof client.purge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.purge.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.purge.post>[0]
          options?: Parameters<typeof client.purge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPurgeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdSnippetsQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/snippets', params] as const
}

export function getSitesSiteIdSnippetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['snippets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdSnippetsQueryKey>
  >({
    queryKey: getSitesSiteIdSnippetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .snippets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdSnippets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['snippets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdSnippetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdSnippets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['snippets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdSnippetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdSnippetsMutationKey() {
  return ['sites', '/sites/{site_id}/snippets', 'POST'] as const
}

export function getPostSitesSiteIdSnippetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['snippets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['snippets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdSnippetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).snippets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdSnippets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['snippets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['snippets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdSnippetsMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdSnippetsSnippetIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
) {
  return ['sites', '/sites/{site_id}/snippets/{snippet_id}', params, params2] as const
}

export function getSitesSiteIdSnippetsSnippetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdSnippetsSnippetIdQueryKey>
  >({
    queryKey: getSitesSiteIdSnippetsSnippetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .snippets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdSnippetsSnippetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSnippetsSnippetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdSnippetsSnippetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdSnippetsSnippetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdSnippetsSnippetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdSnippetsSnippetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdSnippetsSnippetIdMutationKey() {
  return ['sites', '/sites/{site_id}/snippets/{snippet_id}', 'PUT'] as const
}

export function getPutSitesSiteIdSnippetsSnippetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdSnippetsSnippetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).snippets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdSnippetsSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdSnippetsSnippetIdMutationOptions<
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

export function getDeleteSitesSiteIdSnippetsSnippetIdMutationKey() {
  return ['sites', '/sites/{site_id}/snippets/{snippet_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdSnippetsSnippetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdSnippetsSnippetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).snippets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdSnippetsSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['snippets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdSnippetsSnippetIdMutationOptions<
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

export function getSitesSiteIdMetadataQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/metadata', params] as const
}

export function getSitesSiteIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdMetadataQueryKey>
  >({
    queryKey: getSitesSiteIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdMetadataMutationKey() {
  return ['sites', '/sites/{site_id}/metadata', 'PUT'] as const
}

export function getPutSitesSiteIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['metadata']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['metadata']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['metadata']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdBuildHooksQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/build_hooks', params] as const
}

export function getSitesSiteIdBuildHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdBuildHooksQueryKey>
  >({
    queryKey: getSitesSiteIdBuildHooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .build_hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdBuildHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdBuildHooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdBuildHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdBuildHooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdBuildHooksMutationKey() {
  return ['sites', '/sites/{site_id}/build_hooks', 'POST'] as const
}

export function getPostSitesSiteIdBuildHooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['build_hooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdBuildHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).build_hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdBuildHooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['build_hooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdBuildHooksMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdBuildHooksIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
) {
  return ['sites', '/sites/{site_id}/build_hooks/{id}', params, params2] as const
}

export function getSitesSiteIdBuildHooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdBuildHooksIdQueryKey>
  >({
    queryKey: getSitesSiteIdBuildHooksIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .build_hooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdBuildHooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildHooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdBuildHooksIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdBuildHooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildHooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdBuildHooksIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdBuildHooksIdMutationKey() {
  return ['sites', '/sites/{site_id}/build_hooks/{id}', 'PUT'] as const
}

export function getPutSitesSiteIdBuildHooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdBuildHooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).build_hooks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdBuildHooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdBuildHooksIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdBuildHooksIdMutationKey() {
  return ['sites', '/sites/{site_id}/build_hooks/{id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdBuildHooksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdBuildHooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).build_hooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdBuildHooksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['build_hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdBuildHooksIdMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDeploysQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/deploys', params, keyArgs] as const
}

export function getSitesSiteIdDeploysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeploysQueryKey>
  >({
    queryKey: getSitesSiteIdDeploysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .deploys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeploys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdDeploysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeploys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdDeploysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesSiteIdDeploysMutationKey() {
  return ['sites', '/sites/{site_id}/deploys', 'POST'] as const
}

export function getPostSitesSiteIdDeploysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deploys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deploys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deploys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeploys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deploys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['deploys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDeploysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdDeploysDeployIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
) {
  return ['sites', '/sites/{site_id}/deploys/{deploy_id}', params, params2] as const
}

export function getSitesSiteIdDeploysDeployIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeploysDeployIdQueryKey>
  >({
    queryKey: getSitesSiteIdDeploysDeployIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .deploys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDeploysDeployIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDeploysDeployIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdDeploysDeployIdMutationKey() {
  return ['sites', '/sites/{site_id}/deploys/{deploy_id}', 'PUT'] as const
}

export function getPutSitesSiteIdDeploysDeployIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDeploysDeployIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deploys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDeploysDeployId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdDeploysDeployIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdDeploysDeployIdMutationKey() {
  return ['sites', '/sites/{site_id}/deploys/{deploy_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDeploysDeployIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDeploysDeployIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deploys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDeploysDeployId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdDeploysDeployIdMutationOptions<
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

export function getPostDeploysDeployIdCancelMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/cancel', 'POST'] as const
}

export function getPostDeploysDeployIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploys>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deploys>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.deploys>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploysDeployIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploysDeployIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deploys>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.deploys>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploysDeployIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostSitesSiteIdDeploysDeployIdRestoreMutationKey() {
  return ['sites', '/sites/{site_id}/deploys/{deploy_id}/restore', 'POST'] as const
}

export function getPostSitesSiteIdDeploysDeployIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploysDeployIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .deploys(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeploysDeployIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deploys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['deploys']>['restore']['post']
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
  const mutationDefaults = getPostSitesSiteIdDeploysDeployIdRestoreMutationOptions<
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

export function getSitesSiteIdBuildsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/builds', params, keyArgs] as const
}

export function getSitesSiteIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdBuildsQueryKey>
  >({
    queryKey: getSitesSiteIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdBuildsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdBuildsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesSiteIdBuildsMutationKey() {
  return ['sites', '/sites/{site_id}/builds', 'POST'] as const
}

export function getPostSitesSiteIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['builds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['builds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['builds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['builds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdBuildsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdDeployedBranchesQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/deployed-branches', params] as const
}

export function getSitesSiteIdDeployedBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deployed-branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeployedBranchesQueryKey>
  >({
    queryKey: getSitesSiteIdDeployedBranchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        ['deployed-branches'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeployedBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeployedBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deployed-branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDeployedBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeployedBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeployedBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deployed-branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDeployedBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdUnlinkRepoMutationKey() {
  return ['sites', '/sites/{site_id}/unlink_repo', 'PUT'] as const
}

export function getPutSitesSiteIdUnlinkRepoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['unlink_repo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['unlink_repo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['unlink_repo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['unlink_repo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdUnlinkRepoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).unlink_repo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdUnlinkRepo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['unlink_repo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['unlink_repo']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['unlink_repo']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['unlink_repo']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdUnlinkRepoMutationOptions<TError, TOnMutateResult>(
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

export function getPutSitesSiteIdEnableMutationKey() {
  return ['sites', '/sites/{site_id}/enable', 'PUT'] as const
}

export function getPutSitesSiteIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['enable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['enable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['enable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['enable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['enable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['enable']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['enable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdDisableMutationKey() {
  return ['sites', '/sites/{site_id}/disable', 'PUT'] as const
}

export function getPutSitesSiteIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['disable']['put']>[0]
      options: Parameters<ReturnType<typeof client.sites>['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['disable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['disable']['put']>[0]
          options: Parameters<ReturnType<typeof client.sites>['disable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBuildsBuildIdQueryKey(params: Parameters<typeof client.builds>[0]) {
  return ['builds', '/builds/{build_id}', params] as const
}

export function getBuildsBuildIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.builds>[0],
  options?: Parameters<ReturnType<typeof client.builds>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuildsBuildIdQueryKey>
  >({
    queryKey: getBuildsBuildIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .builds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBuildsBuildIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBuildsBuildIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBuildsBuildIdLogMutationKey() {
  return ['builds', '/builds/{build_id}/log', 'POST'] as const
}

export function getPostBuildsBuildIdLogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builds>['log']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.builds>['log']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.builds>['log']['post']>[0]
      options?: Parameters<ReturnType<typeof client.builds>['log']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuildsBuildIdLogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.builds(params).log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuildsBuildIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builds>['log']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builds>['log']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.builds>['log']['post']>[0]
          options?: Parameters<ReturnType<typeof client.builds>['log']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuildsBuildIdLogMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBuildsBuildIdStartMutationKey() {
  return ['builds', '/builds/{build_id}/start', 'POST'] as const
}

export function getPostBuildsBuildIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builds>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.builds>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.builds>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.builds>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuildsBuildIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.builds(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuildsBuildIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.builds>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.builds>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.builds>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.builds>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuildsBuildIdStartMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdBuildsStatusQueryKey(params: Parameters<typeof client>[0]) {
  return ['{account_id}', '/{account_id}/builds/status', params] as const
}

export function getAccountIdBuildsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['builds']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdBuildsStatusQueryKey>
  >({
    queryKey: getAccountIdBuildsStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).builds.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdBuildsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdBuildsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['builds']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdBuildsStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdBuildsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdBuildsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['builds']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdBuildsStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdDnsQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/dns', params] as const
}

export function getSitesSiteIdDnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['dns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDnsQueryKey>
  >({
    queryKey: getSitesSiteIdDnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .dns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdDnsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdDnsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSitesSiteIdDnsMutationKey() {
  return ['sites', '/sites/{site_id}/dns', 'PUT'] as const
}

export function getPutSitesSiteIdDnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['dns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['dns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).dns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['dns']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['dns']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdDnsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdRollbackMutationKey() {
  return ['sites', '/sites/{site_id}/rollback', 'PUT'] as const
}

export function getPutSitesSiteIdRollbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['rollback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['rollback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['rollback']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['rollback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).rollback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdRollback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['rollback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['rollback']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['rollback']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['rollback']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdRollbackMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeploysDeployIdQueryKey(params: Parameters<typeof client.deploys>[0]) {
  return ['deploys', '/deploys/{deploy_id}', params] as const
}

export function getDeploysDeployIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: Parameters<ReturnType<typeof client.deploys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeploysDeployIdQueryKey>
  >({
    queryKey: getDeploysDeployIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deploys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeploysDeployIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeploysDeployIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDeploysDeployIdMutationKey() {
  return ['deploys', '/deploys/{deploy_id}', 'DELETE'] as const
}

export function getDeleteDeploysDeployIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deploys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.deploys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeploysDeployIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeploysDeployId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deploys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.deploys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeploysDeployIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeploysDeployIdLockMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/lock', 'POST'] as const
}

export function getPostDeploysDeployIdLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploys>['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deploys>['lock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.deploys>['lock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploysDeployIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploysDeployIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['lock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deploys>['lock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.deploys>['lock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploysDeployIdLockMutationOptions<TError, TOnMutateResult>(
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

export function getPostDeploysDeployIdUnlockMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/unlock', 'POST'] as const
}

export function getPostDeploysDeployIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploys>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deploys>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.deploys>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploysDeployIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploysDeployIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploys>['unlock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deploys>['unlock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.deploys>['unlock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploysDeployIdUnlockMutationOptions<TError, TOnMutateResult>(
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

export function getPutDeploysDeployIdFilesPathMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/files/{path}', 'PUT'] as const
}

export function getPutDeploysDeployIdFilesPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeploysDeployIdFilesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).files(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploysDeployIdFilesPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['files']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDeploysDeployIdFilesPathMutationOptions<TError, TOnMutateResult>(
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

export function getPutDeploysDeployIdFunctionsNameMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/functions/{name}', 'PUT'] as const
}

export function getPutDeploysDeployIdFunctionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['functions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeploysDeployIdFunctionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).functions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploysDeployIdFunctionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDeploysDeployIdFunctionsNameMutationOptions<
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

export function getPutDeploysDeployIdServerCodeShaMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/server/{code_sha}', 'PUT'] as const
}

export function getPutDeploysDeployIdServerCodeShaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['server']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeploysDeployIdServerCodeShaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploys(params).server(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploysDeployIdServerCodeSha<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['server']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.deploys>['server']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDeploysDeployIdServerCodeShaMutationOptions<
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

export function getPutDeploysDeployIdEdgeFunctionsCodeShaMutationKey() {
  return ['deploys', '/deploys/{deploy_id}/edge_functions/{code_sha}', 'PUT'] as const
}

export function getPutDeploysDeployIdEdgeFunctionsCodeShaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['edge_functions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeploysDeployIdEdgeFunctionsCodeShaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .deploys(params)
        .edge_functions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploysDeployIdEdgeFunctionsCodeSha<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploys>[0],
  params2: Parameters<ReturnType<typeof client.deploys>['edge_functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.deploys>['edge_functions']>['put']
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
  const mutationDefaults = getPutDeploysDeployIdEdgeFunctionsCodeShaMutationOptions<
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

export function getFormsFormIdSubmissionsQueryKey(
  params: Parameters<typeof client.forms>[0],
  options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms/{form_id}/submissions', params, keyArgs] as const
}

export function getFormsFormIdSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms>[0],
  options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormsFormIdSubmissionsQueryKey>
  >({
    queryKey: getFormsFormIdSubmissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .forms(params)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormsFormIdSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsFormIdSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormsFormIdSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormsFormIdSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsFormIdSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormsFormIdSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHooksQueryKey(options: Parameters<typeof client.hooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hooks', '/hooks', keyArgs] as const
}

export function getHooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(options: Parameters<typeof client.hooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHooksQueryKey>
  >({
    queryKey: getHooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHooks<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHooks<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHooksMutationKey() {
  return ['hooks', '/hooks', 'POST'] as const
}

export function getPostHooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hooks.post>[0]
      options: Parameters<typeof client.hooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHooks<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hooks.post>[0]
          options: Parameters<typeof client.hooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHooksHookIdQueryKey(params: Parameters<typeof client.hooks>[0]) {
  return ['hooks', '/hooks/{hook_id}', params] as const
}

export function getHooksHookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: Parameters<ReturnType<typeof client.hooks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHooksHookIdQueryKey>
  >({
    queryKey: getHooksHookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHooksHookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHooksHookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHooksHookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHooksHookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHooksHookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHooksHookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutHooksHookIdMutationKey() {
  return ['hooks', '/hooks/{hook_id}', 'PUT'] as const
}

export function getPutHooksHookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hooks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.hooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHooksHookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.hooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.hooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutHooksHookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHooksHookIdMutationKey() {
  return ['hooks', '/hooks/{hook_id}', 'DELETE'] as const
}

export function getDeleteHooksHookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHooksHookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHooksHookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHooksHookIdEnableMutationKey() {
  return ['hooks', '/hooks/{hook_id}/enable', 'POST'] as const
}

export function getPostHooksHookIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hooks>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hooks>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.hooks>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHooksHookIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHooksHookIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hooks>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.hooks>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.hooks>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHooksHookIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHooksTypesQueryKey(options?: Parameters<typeof client.hooks.types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hooks', '/hooks/types', keyArgs] as const
}

export function getHooksTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.types.get>>['error'], null>,
>(options?: Parameters<typeof client.hooks.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHooksTypesQueryKey>
  >({
    queryKey: getHooksTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hooks.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHooksTypes<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHooksTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hooks.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHooksTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHooksTypes<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHooksTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hooks.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHooksTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauthTicketsMutationKey() {
  return ['oauth', '/oauth/tickets', 'POST'] as const
}

export function getPostOauthTicketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.tickets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.tickets.post>[0]
      options: Parameters<typeof client.oauth.tickets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.tickets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.tickets.post>[0]
          options: Parameters<typeof client.oauth.tickets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTicketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthTicketsTicketIdQueryKey(
  params: Parameters<typeof client.oauth.tickets>[0],
) {
  return ['oauth', '/oauth/tickets/{ticket_id}', params] as const
}

export function getOauthTicketsTicketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth.tickets>[0],
  options?: Parameters<ReturnType<typeof client.oauth.tickets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthTicketsTicketIdQueryKey>
  >({
    queryKey: getOauthTicketsTicketIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth
        .tickets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOauthTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth.tickets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOauthTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOauthTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth.tickets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOauthTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOauthTicketsTicketIdExchangeMutationKey() {
  return ['oauth', '/oauth/tickets/{ticket_id}/exchange', 'POST'] as const
}

export function getPostOauthTicketsTicketIdExchangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['exchange']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['exchange']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.oauth.tickets>['exchange']['post']>[0]
      options?: Parameters<ReturnType<typeof client.oauth.tickets>['exchange']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTicketsTicketIdExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.tickets(params).exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthTicketsTicketIdExchange<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['exchange']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['exchange']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.oauth.tickets>['exchange']['post']>[0]
          options?: Parameters<ReturnType<typeof client.oauth.tickets>['exchange']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTicketsTicketIdExchangeMutationOptions<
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

export function getDeployKeysQueryKey() {
  return ['deploy_keys', '/deploy_keys'] as const
}

export function getDeployKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.deploy_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeployKeysQueryKey>
  >({
    queryKey: getDeployKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeployKeys<
  TData = Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeployKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploy_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeployKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeployKeys<
  TData = Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeployKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploy_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeployKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDeployKeysMutationKey() {
  return ['deploy_keys', '/deploy_keys', 'POST'] as const
}

export function getPostDeployKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deploy_keys.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.deploy_keys.post>[0]
      options?: Parameters<typeof client.deploy_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeployKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploy_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeployKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.deploy_keys.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.deploy_keys.post>[0]
          options?: Parameters<typeof client.deploy_keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeployKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeployKeysKeyIdQueryKey(params: Parameters<typeof client.deploy_keys>[0]) {
  return ['deploy_keys', '/deploy_keys/{key_id}', params] as const
}

export function getDeployKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy_keys>[0],
  options?: Parameters<ReturnType<typeof client.deploy_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeployKeysKeyIdQueryKey>
  >({
    queryKey: getDeployKeysKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deploy_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeployKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy_keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeployKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeployKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy_keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeployKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDeployKeysKeyIdMutationKey() {
  return ['deploy_keys', '/deploy_keys/{key_id}', 'DELETE'] as const
}

export function getDeleteDeployKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploy_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deploy_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.deploy_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeployKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploy_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeployKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploy_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deploy_keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.deploy_keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeployKeysKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSlugSitesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{account_slug}', '/{account_slug}/sites', params, keyArgs] as const
}

export function getAccountSlugSitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSlugSitesQueryKey>
  >({
    queryKey: getAccountSlugSitesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSlugSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSlugSitesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSlugSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSlugSitesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountSlugSitesMutationKey() {
  return ['{account_slug}', '/{account_slug}/sites', 'POST'] as const
}

export function getPostAccountSlugSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['sites']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['sites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSlugSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSlugSites<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['sites']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['sites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSlugSitesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSlugMembersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{account_slug}', '/{account_slug}/members', params] as const
}

export function getAccountSlugMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSlugMembersQueryKey>
  >({
    queryKey: getAccountSlugMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSlugMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSlugMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSlugMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSlugMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountSlugMembersMutationKey() {
  return ['{account_slug}', '/{account_slug}/members', 'POST'] as const
}

export function getPostAccountSlugMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSlugMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSlugMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSlugMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSlugMembersMemberIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return ['{account_slug}', '/{account_slug}/members/{member_id}', params, params2] as const
}

export function getAccountSlugMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSlugMembersMemberIdQueryKey>
  >({
    queryKey: getAccountSlugMembersMemberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSlugMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountSlugMembersMemberIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountSlugMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSlugMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountSlugMembersMemberIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountSlugMembersMemberIdMutationKey() {
  return ['{account_slug}', '/{account_slug}/members/{member_id}', 'PUT'] as const
}

export function getPutAccountSlugMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountSlugMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountSlugMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountSlugMembersMemberIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountSlugMembersMemberIdMutationKey() {
  return ['{account_slug}', '/{account_slug}/members/{member_id}', 'DELETE'] as const
}

export function getDeleteAccountSlugMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountSlugMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountSlugMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountSlugMembersMemberIdMutationOptions<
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

export function getBillingPaymentMethodsQueryKey() {
  return ['billing', '/billing/payment_methods'] as const
}

export function getBillingPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.payment_methods.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.payment_methods.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingPaymentMethodsQueryKey>
  >({
    queryKey: getBillingPaymentMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsTypesQueryKey() {
  return ['accounts', '/accounts/types'] as const
}

export function getAccountsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.types.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsTypesQueryKey>
  >({
    queryKey: getAccountsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{account_id}', params] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{account_id}', 'PUT'] as const
}

export function getPutAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{account_id}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAccountIdAuditQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{account_id}/audit', params, keyArgs] as const
}

export function getAccountsAccountIdAuditQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAuditQueryKey>
  >({
    queryKey: getAccountsAccountIdAuditQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .audit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAudit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAuditQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdAudit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAuditQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAgentRunnersQueryKey(options: Parameters<typeof client.agent_runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent_runners', '/agent_runners', keyArgs] as const
}

export function getAgentRunnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.get>>['error'], null>,
>(options: Parameters<typeof client.agent_runners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgentRunnersQueryKey>
  >({
    queryKey: getAgentRunnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agent_runners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgentRunners<
  TData = Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.agent_runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAgentRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgentRunners<
  TData = Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.agent_runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAgentRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAgentRunnersMutationKey() {
  return ['agent_runners', '/agent_runners', 'POST'] as const
}

export function getPostAgentRunnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agent_runners.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.agent_runners.post>[0]
      options: Parameters<typeof client.agent_runners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.agent_runners.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.agent_runners.post>[0]
          options: Parameters<typeof client.agent_runners.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentRunnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdAgentRunnersMutationKey() {
  return ['sites', '/sites/{site_id}/agent_runners', 'POST'] as const
}

export function getPostSitesSiteIdAgentRunnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['agent_runners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['agent_runners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['agent_runners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['agent_runners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdAgentRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).agent_runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdAgentRunners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['agent_runners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['agent_runners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['agent_runners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['agent_runners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdAgentRunnersMutationOptions<TError, TOnMutateResult>(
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

export function getAgentRunnersAgentRunnerIdQueryKey(
  params: Parameters<typeof client.agent_runners>[0],
) {
  return ['agent_runners', '/agent_runners/{agent_runner_id}', params] as const
}

export function getAgentRunnersAgentRunnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: Parameters<ReturnType<typeof client.agent_runners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentRunnersAgentRunnerIdQueryKey>
  >({
    queryKey: getAgentRunnersAgentRunnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agent_runners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentRunnersAgentRunnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentRunnersAgentRunnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentRunnersAgentRunnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentRunnersAgentRunnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAgentRunnersAgentRunnerIdMutationKey() {
  return ['agent_runners', '/agent_runners/{agent_runner_id}', 'DELETE'] as const
}

export function getDeleteAgentRunnersAgentRunnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent_runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent_runners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.agent_runners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAgentRunnersAgentRunnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAgentRunnersAgentRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.agent_runners>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.agent_runners>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAgentRunnersAgentRunnerIdMutationOptions<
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

export function getPatchAgentRunnersAgentRunnerIdMutationKey() {
  return ['agent_runners', '/agent_runners/{agent_runner_id}', 'PATCH'] as const
}

export function getPatchAgentRunnersAgentRunnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent_runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent_runners>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.agent_runners>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAgentRunnersAgentRunnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAgentRunnersAgentRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.agent_runners>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.agent_runners>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAgentRunnersAgentRunnerIdMutationOptions<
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

export function getPostAgentRunnersAgentRunnerIdStopMutationKey() {
  return ['agent_runners', '/agent_runners/{agent_runner_id}/stop', 'POST'] as const
}

export function getPostAgentRunnersAgentRunnerIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent_runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent_runners>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agent_runners>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersAgentRunnerIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunnersAgentRunnerIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.agent_runners>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.agent_runners>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentRunnersAgentRunnerIdStopMutationOptions<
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

export function getAgentRunnersAgentRunnerIdDiffQueryKey(
  params: Parameters<typeof client.agent_runners>[0],
  options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent_runners', '/agent_runners/{agent_runner_id}/diff', params, keyArgs] as const
}

export function getAgentRunnersAgentRunnerIdDiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentRunnersAgentRunnerIdDiffQueryKey>
  >({
    queryKey: getAgentRunnersAgentRunnerIdDiffQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agent_runners(params)
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentRunnersAgentRunnerIdDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentRunnersAgentRunnerIdDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentRunnersAgentRunnerIdDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentRunnersAgentRunnerIdDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAgentRunnersAgentRunnerIdArchiveMutationKey() {
  return ['agent_runners', '/agent_runners/{agent_runner_id}/archive', 'POST'] as const
}

export function getPostAgentRunnersAgentRunnerIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent_runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent_runners>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agent_runners>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersAgentRunnerIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunnersAgentRunnerIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.agent_runners>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.agent_runners>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentRunnersAgentRunnerIdArchiveMutationOptions<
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

export function getAgentRunnersAgentRunnerIdSessionsQueryKey(
  params: Parameters<typeof client.agent_runners>[0],
  options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent_runners', '/agent_runners/{agent_runner_id}/sessions', params, keyArgs] as const
}

export function getAgentRunnersAgentRunnerIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsQueryKey>
  >({
    queryKey: getAgentRunnersAgentRunnerIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentRunnersAgentRunnerIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentRunnersAgentRunnerIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentRunnersAgentRunnerIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentRunnersAgentRunnerIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAgentRunnersAgentRunnerIdSessionsMutationKey() {
  return ['agent_runners', '/agent_runners/{agent_runner_id}/sessions', 'POST'] as const
}

export function getPostAgentRunnersAgentRunnerIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent_runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.agent_runners>['sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersAgentRunnerIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent_runners(params).sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunnersAgentRunnerIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.agent_runners>['sessions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentRunnersAgentRunnerIdSessionsMutationOptions<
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

export function getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
) {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    params,
    params2,
  ] as const
}

export function getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey>
  >({
    queryKey: getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationKey() {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    'DELETE',
  ] as const
}

export function getDeleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['delete']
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
    getDeleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationOptions<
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

export function getPatchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationKey() {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    'PATCH',
  ] as const
}

export function getPatchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['patch']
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
    getPatchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdMutationOptions<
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

export function getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopMutationKey() {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop',
    'POST',
  ] as const
}

export function getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions(params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['stop']['post']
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
    getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopMutationOptions<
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

export function getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersMutationKey() {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/answers',
    'POST',
  ] as const
}

export function getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .agent_runners(params)
        .sessions(params2)
        .answers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent_runners>[0],
  params2: Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['answers']['post']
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
    getPostAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersMutationOptions<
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

export function getSubmissionsSubmissionIdQueryKey(
  params: Parameters<typeof client.submissions>[0],
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/{submission_id}', params, keyArgs] as const
}

export function getSubmissionsSubmissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
  >({
    queryKey: getSubmissionsSubmissionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .submissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubmissionsSubmissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.submissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubmissionsSubmissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubmissionsSubmissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.submissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubmissionsSubmissionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSubmissionsSubmissionIdMutationKey() {
  return ['submissions', '/submissions/{submission_id}', 'DELETE'] as const
}

export function getDeleteSubmissionsSubmissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.submissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubmissionsSubmissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.submissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubmissionsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubmissionsSubmissionIdMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdServiceInstancesQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/service-instances', params] as const
}

export function getSitesSiteIdServiceInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['service-instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdServiceInstancesQueryKey>
  >({
    queryKey: getSitesSiteIdServiceInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        ['service-instances'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdServiceInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdServiceInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['service-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdServiceInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdServiceInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdServiceInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['service-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdServiceInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdServicesAddonInstancesMutationKey() {
  return ['sites', '/sites/{site_id}/services/{addon}/instances', 'POST'] as const
}

export function getPostSitesSiteIdServicesAddonInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdServicesAddonInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .services(params2)
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdServicesAddonInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']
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
  const mutationDefaults = getPostSitesSiteIdServicesAddonInstancesMutationOptions<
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

export function getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
) {
  return [
    'sites',
    '/sites/{site_id}/services/{addon}/instances/{instance_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getSitesSiteIdServicesAddonInstancesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey>
  >({
    queryKey: getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .services(params2)
        .instances(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdServicesAddonInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdServicesAddonInstancesInstanceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdServicesAddonInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdServicesAddonInstancesInstanceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdServicesAddonInstancesInstanceIdMutationKey() {
  return ['sites', '/sites/{site_id}/services/{addon}/instances/{instance_id}', 'PUT'] as const
}

export function getPutSitesSiteIdServicesAddonInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdServicesAddonInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .services(params2)
        .instances(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdServicesAddonInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['put']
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
  const mutationDefaults = getPutSitesSiteIdServicesAddonInstancesInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdServicesAddonInstancesInstanceIdMutationKey() {
  return ['sites', '/sites/{site_id}/services/{addon}/instances/{instance_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdServicesAddonInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdServicesAddonInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .services(params2)
        .instances(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdServicesAddonInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['services']>['instances']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['services']>['instances']
            >['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdServicesAddonInstancesInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0],
) {
  return [
    'sites',
    '/sites/{site_id}/identity/{identity_id}/users/{user_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getSitesSiteIdIdentityIdentityIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey>
  >({
    queryKey: getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .identity(params2)
        .users(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdIdentityIdentityIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdIdentityIdentityIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdIdentityIdentityIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdIdentityIdentityIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdIdentityIdentityIdUsersLookupMutationKey() {
  return ['sites', '/sites/{site_id}/identity/{identity_id}/users/lookup', 'POST'] as const
}

export function getPostSitesSiteIdIdentityIdentityIdUsersLookupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdIdentityIdentityIdUsersLookupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .identity(params2)
        .users.lookup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdIdentityIdentityIdUsersLookup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['identity']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['identity']>['users']['lookup']['post']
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
  const mutationDefaults = getPostSitesSiteIdIdentityIdentityIdUsersLookupMutationOptions<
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

export function getServicesIndexQueryKey() {
  return ['services', '/services/'] as const
}

export function getServicesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesIndexQueryKey>
  >({
    queryKey: getServicesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServicesAddonNameQueryKey(params: Parameters<typeof client.services>[0]) {
  return ['services', '/services/{addonName}', params] as const
}

export function getServicesAddonNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesAddonNameQueryKey>
  >({
    queryKey: getServicesAddonNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesAddonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAddonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesAddonNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServicesAddonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAddonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesAddonNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServicesAddonNameManifestQueryKey(
  params: Parameters<typeof client.services>[0],
) {
  return ['services', '/services/{addonName}/manifest', params] as const
}

export function getServicesAddonNameManifestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['manifest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesAddonNameManifestQueryKey>
  >({
    queryKey: getServicesAddonNameManifestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesAddonNameManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAddonNameManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesAddonNameManifestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesAddonNameManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesAddonNameManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesAddonNameManifestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSiteIdTrafficSplitsQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/traffic_splits', params] as const
}

export function getSitesSiteIdTrafficSplitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdTrafficSplitsQueryKey>
  >({
    queryKey: getSitesSiteIdTrafficSplitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .traffic_splits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdTrafficSplits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdTrafficSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdTrafficSplitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdTrafficSplits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdTrafficSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdTrafficSplitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdTrafficSplitsMutationKey() {
  return ['sites', '/sites/{site_id}/traffic_splits', 'POST'] as const
}

export function getPostSitesSiteIdTrafficSplitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['traffic_splits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdTrafficSplitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).traffic_splits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdTrafficSplits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['traffic_splits']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdTrafficSplitsMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdTrafficSplitsSplitTestIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
) {
  return ['sites', '/sites/{site_id}/traffic_splits/{split_test_id}', params, params2] as const
}

export function getSitesSiteIdTrafficSplitsSplitTestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdTrafficSplitsSplitTestIdQueryKey>
  >({
    queryKey: getSitesSiteIdTrafficSplitsSplitTestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .traffic_splits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdTrafficSplitsSplitTestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdTrafficSplitsSplitTestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdTrafficSplitsSplitTestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdTrafficSplitsSplitTestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdTrafficSplitsSplitTestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdTrafficSplitsSplitTestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdTrafficSplitsSplitTestIdMutationKey() {
  return ['sites', '/sites/{site_id}/traffic_splits/{split_test_id}', 'PUT'] as const
}

export function getPutSitesSiteIdTrafficSplitsSplitTestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdTrafficSplitsSplitTestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).traffic_splits(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdTrafficSplitsSplitTestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']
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
  const mutationDefaults = getPutSitesSiteIdTrafficSplitsSplitTestIdMutationOptions<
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

export function getPostSitesSiteIdTrafficSplitsSplitTestIdPublishMutationKey() {
  return ['sites', '/sites/{site_id}/traffic_splits/{split_test_id}/publish', 'POST'] as const
}

export function getPostSitesSiteIdTrafficSplitsSplitTestIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdTrafficSplitsSplitTestIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .traffic_splits(params2)
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdTrafficSplitsSplitTestIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['publish']['post']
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
  const mutationDefaults = getPostSitesSiteIdTrafficSplitsSplitTestIdPublishMutationOptions<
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

export function getPostSitesSiteIdTrafficSplitsSplitTestIdUnpublishMutationKey() {
  return ['sites', '/sites/{site_id}/traffic_splits/{split_test_id}/unpublish', 'POST'] as const
}

export function getPostSitesSiteIdTrafficSplitsSplitTestIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdTrafficSplitsSplitTestIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .traffic_splits(params2)
        .unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdTrafficSplitsSplitTestIdUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['unpublish']['post']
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
  const mutationDefaults = getPostSitesSiteIdTrafficSplitsSplitTestIdUnpublishMutationOptions<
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

export function getDnsZonesQueryKey(options?: Parameters<typeof client.dns_zones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns_zones', '/dns_zones', keyArgs] as const
}

export function getDnsZonesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.get>>['error'], null>,
>(options?: Parameters<typeof client.dns_zones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDnsZonesQueryKey>
  >({
    queryKey: getDnsZonesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns_zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDnsZones<
  TData = Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns_zones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDnsZonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDnsZones<
  TData = Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns_zones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDnsZonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDnsZonesMutationKey() {
  return ['dns_zones', '/dns_zones', 'POST'] as const
}

export function getPostDnsZonesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dns_zones.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dns_zones.post>[0]
      options?: Parameters<typeof client.dns_zones.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns_zones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsZones<
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dns_zones.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dns_zones.post>[0]
          options?: Parameters<typeof client.dns_zones.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDnsZonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDnsZonesZoneIdQueryKey(params: Parameters<typeof client.dns_zones>[0]) {
  return ['dns_zones', '/dns_zones/{zone_id}', params] as const
}

export function getDnsZonesZoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: Parameters<ReturnType<typeof client.dns_zones>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsZonesZoneIdQueryKey>
  >({
    queryKey: getDnsZonesZoneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dns_zones(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsZonesZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dns_zones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDnsZonesZoneIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDnsZonesZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dns_zones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDnsZonesZoneIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDnsZonesZoneIdMutationKey() {
  return ['dns_zones', '/dns_zones/{zone_id}', 'DELETE'] as const
}

export function getDeleteDnsZonesZoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dns_zones>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns_zones>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dns_zones>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dns_zones>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsZonesZoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns_zones(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsZonesZoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dns_zones>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dns_zones>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDnsZonesZoneIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDnsZonesZoneIdTransferMutationKey() {
  return ['dns_zones', '/dns_zones/{zone_id}/transfer', 'PUT'] as const
}

export function getPutDnsZonesZoneIdTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['transfer']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dns_zones>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns_zones>['transfer']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dns_zones>['transfer']['put']>[0]
      options?: Parameters<ReturnType<typeof client.dns_zones>['transfer']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDnsZonesZoneIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns_zones(params).transfer.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsZonesZoneIdTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['transfer']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['transfer']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dns_zones>['transfer']['put']>[0]
          options?: Parameters<ReturnType<typeof client.dns_zones>['transfer']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDnsZonesZoneIdTransferMutationOptions<TError, TOnMutateResult>(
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

export function getDnsZonesZoneIdDnsRecordsQueryKey(
  params: Parameters<typeof client.dns_zones>[0],
) {
  return ['dns_zones', '/dns_zones/{zone_id}/dns_records', params] as const
}

export function getDnsZonesZoneIdDnsRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsZonesZoneIdDnsRecordsQueryKey>
  >({
    queryKey: getDnsZonesZoneIdDnsRecordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dns_zones(params)
        .dns_records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsZonesZoneIdDnsRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdDnsRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsZonesZoneIdDnsRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsZonesZoneIdDnsRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdDnsRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsZonesZoneIdDnsRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsZonesZoneIdDnsRecordsMutationKey() {
  return ['dns_zones', '/dns_zones/{zone_id}/dns_records', 'POST'] as const
}

export function getPostDnsZonesZoneIdDnsRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dns_zones>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsZonesZoneIdDnsRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns_zones(params).dns_records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsZonesZoneIdDnsRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns_zones>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDnsZonesZoneIdDnsRecordsMutationOptions<TError, TOnMutateResult>(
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

export function getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
) {
  return ['dns_zones', '/dns_zones/{zone_id}/dns_records/{dns_record_id}', params, params2] as const
}

export function getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey>
  >({
    queryKey: getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dns_zones(params)
        .dns_records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsZonesZoneIdDnsRecordsDnsRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsZonesZoneIdDnsRecordsDnsRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDnsZonesZoneIdDnsRecordsDnsRecordIdMutationKey() {
  return ['dns_zones', '/dns_zones/{zone_id}/dns_records/{dns_record_id}', 'DELETE'] as const
}

export function getDeleteDnsZonesZoneIdDnsRecordsDnsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsZonesZoneIdDnsRecordsDnsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dns_zones(params)
        .dns_records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsZonesZoneIdDnsRecordsDnsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns_zones>[0],
  params2: Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['delete']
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
  const mutationDefaults = getDeleteDnsZonesZoneIdDnsRecordsDnsRecordIdMutationOptions<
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

export function getSitesSiteIdDevServersQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/dev_servers', params, keyArgs] as const
}

export function getSitesSiteIdDevServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDevServersQueryKey>
  >({
    queryKey: getSitesSiteIdDevServersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .dev_servers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDevServers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDevServersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDevServers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDevServersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDevServersMutationKey() {
  return ['sites', '/sites/{site_id}/dev_servers', 'POST'] as const
}

export function getPostSitesSiteIdDevServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['dev_servers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDevServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).dev_servers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDevServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['dev_servers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDevServersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdDevServersMutationKey() {
  return ['sites', '/sites/{site_id}/dev_servers', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDevServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['dev_servers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDevServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).dev_servers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDevServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['dev_servers']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdDevServersMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDevServersDevServerIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
) {
  return ['sites', '/sites/{site_id}/dev_servers/{dev_server_id}', params, params2] as const
}

export function getSitesSiteIdDevServersDevServerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDevServersDevServerIdQueryKey>
  >({
    queryKey: getSitesSiteIdDevServersDevServerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .dev_servers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDevServersDevServerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServersDevServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDevServersDevServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDevServersDevServerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServersDevServerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDevServersDevServerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDevServersDevServerIdStateMutationKey() {
  return ['sites', '/sites/{site_id}/dev_servers/{dev_server_id}/state', 'POST'] as const
}

export function getPostSitesSiteIdDevServersDevServerIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDevServersDevServerIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .dev_servers(params2)
        .state.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDevServersDevServerIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_servers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']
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
  const mutationDefaults = getPostSitesSiteIdDevServersDevServerIdStateMutationOptions<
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

export function getSitesSiteIdDevServerHooksQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/dev_server_hooks', params] as const
}

export function getSitesSiteIdDevServerHooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDevServerHooksQueryKey>
  >({
    queryKey: getSitesSiteIdDevServerHooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .dev_server_hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDevServerHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServerHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDevServerHooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDevServerHooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServerHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDevServerHooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDevServerHooksMutationKey() {
  return ['sites', '/sites/{site_id}/dev_server_hooks', 'POST'] as const
}

export function getPostSitesSiteIdDevServerHooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDevServerHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).dev_server_hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDevServerHooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDevServerHooksMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDevServerHooksIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
) {
  return ['sites', '/sites/{site_id}/dev_server_hooks/{id}', params, params2] as const
}

export function getSitesSiteIdDevServerHooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDevServerHooksIdQueryKey>
  >({
    queryKey: getSitesSiteIdDevServerHooksIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .dev_server_hooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDevServerHooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServerHooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDevServerHooksIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDevServerHooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDevServerHooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDevServerHooksIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdDevServerHooksIdMutationKey() {
  return ['sites', '/sites/{site_id}/dev_server_hooks/{id}', 'PUT'] as const
}

export function getPutSitesSiteIdDevServerHooksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDevServerHooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .dev_server_hooks(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDevServerHooksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['put']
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
  const mutationDefaults = getPutSitesSiteIdDevServerHooksIdMutationOptions<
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

export function getDeleteSitesSiteIdDevServerHooksIdMutationKey() {
  return ['sites', '/sites/{site_id}/dev_server_hooks/{id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDevServerHooksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDevServerHooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .dev_server_hooks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDevServerHooksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdDevServerHooksIdMutationOptions<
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

export function getAiGatewayProvidersQueryKey() {
  return ['ai-gateway', '/ai-gateway/providers'] as const
}

export function getAiGatewayProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['ai-gateway']['providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiGatewayProvidersQueryKey>
  >({
    queryKey: getAiGatewayProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ai-gateway'].providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAiGatewayProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiGatewayProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ai-gateway']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiGatewayProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiGatewayProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiGatewayProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ai-gateway']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiGatewayProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSiteIdAiGatewayTokenQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/ai-gateway/token', params] as const
}

export function getSitesSiteIdAiGatewayTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdAiGatewayTokenQueryKey>
  >({
    queryKey: getSitesSiteIdAiGatewayTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        ['ai-gateway'].token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdAiGatewayToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAiGatewayTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdAiGatewayTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdAiGatewayToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAiGatewayTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdAiGatewayTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdAiGatewayTokenQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{account_id}/ai-gateway/token', params] as const
}

export function getAccountsAccountIdAiGatewayTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAiGatewayTokenQueryKey>
  >({
    queryKey: getAccountsAccountIdAiGatewayTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['ai-gateway'].token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAiGatewayToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAiGatewayTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAiGatewayTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdAiGatewayToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAiGatewayTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAiGatewayTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/database', params, keyArgs] as const
}

export function getSitesSiteIdDatabaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabase<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabase<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDatabaseMutationKey() {
  return ['sites', '/sites/{site_id}/database', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['database']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['database']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['database']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['database']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDatabaseMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSitesSiteIdDatabaseMutationKey() {
  return ['sites', '/sites/{site_id}/database', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['database']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['database']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).database.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDatabase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['database']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['database']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdDatabaseMutationOptions<TError, TOnMutateResult>(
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

export function getPostSitesSiteIdDatabaseBranchMutationKey() {
  return ['sites', '/sites/{site_id}/database/branch', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseBranchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['database']['branch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['database']['branch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).database.branch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabaseBranch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['database']['branch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['database']['branch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDatabaseBranchMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDatabaseBranchesQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{site_id}/database/branches', params] as const
}

export function getSitesSiteIdDatabaseBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseBranchesQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseBranchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseBranchBranchIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{site_id}/database/branch/{branch_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSitesSiteIdDatabaseBranchBranchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseBranchBranchIdQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseBranchBranchIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.branch(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseBranchBranchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseBranchBranchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseBranchBranchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseBranchBranchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseBranchBranchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseBranchBranchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdDatabaseBranchBranchIdMutationKey() {
  return ['sites', '/sites/{site_id}/database/branch/{branch_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDatabaseBranchBranchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDatabaseBranchBranchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.branch(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDatabaseBranchBranchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdDatabaseBranchBranchIdMutationOptions<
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

export function getPostSitesSiteIdDatabaseBranchBranchIdResetMutationKey() {
  return ['sites', '/sites/{site_id}/database/branch/{branch_id}/reset', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseBranchBranchIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseBranchBranchIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.branch(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabaseBranchBranchIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['branch']>['reset']['post']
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
  const mutationDefaults = getPostSitesSiteIdDatabaseBranchBranchIdResetMutationOptions<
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

export function getPutSitesSiteIdDatabaseBranchBranchIdComputeSettingsMutationKey() {
  return ['sites', '/sites/{site_id}/database/branch/{branch_id}/compute/settings', 'PUT'] as const
}

export function getPutSitesSiteIdDatabaseBranchBranchIdComputeSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sites>['database']['branch']
        >['compute']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sites>['database']['branch']
          >['compute']['settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sites>['database']['branch']
        >['compute']['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sites>['database']['branch']
        >['compute']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDatabaseBranchBranchIdComputeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.branch(params2)
        .compute.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDatabaseBranchBranchIdComputeSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sites>['database']['branch']
        >['compute']['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['branch']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.sites>['database']['branch']
              >['compute']['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.sites>['database']['branch']
            >['compute']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.sites>['database']['branch']
            >['compute']['settings']['put']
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
  const mutationDefaults = getPutSitesSiteIdDatabaseBranchBranchIdComputeSettingsMutationOptions<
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

export function getSitesSiteIdDatabaseComputeSettingsQueryKey(
  params: Parameters<typeof client.sites>[0],
) {
  return ['sites', '/sites/{site_id}/database/compute/settings', params] as const
}

export function getSitesSiteIdDatabaseComputeSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<
    ReturnType<typeof client.sites>['database']['compute']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseComputeSettingsQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseComputeSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.compute.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseComputeSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseComputeSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.sites>['database']['compute']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseComputeSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseComputeSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseComputeSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.sites>['database']['compute']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseComputeSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdDatabaseComputeSettingsMutationKey() {
  return ['sites', '/sites/{site_id}/database/compute/settings', 'PUT'] as const
}

export function getPutSitesSiteIdDatabaseComputeSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['database']['compute']['settings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.sites>['database']['compute']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdDatabaseComputeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.compute.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdDatabaseComputeSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.sites>['database']['compute']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.sites>['database']['compute']['settings']['put']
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
  const mutationDefaults = getPutSitesSiteIdDatabaseComputeSettingsMutationOptions<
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

export function getDeleteSitesSiteIdDatabaseComputeSettingsMutationKey() {
  return ['sites', '/sites/{site_id}/database/compute/settings', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDatabaseComputeSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.sites>['database']['compute']['settings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.sites>['database']['compute']['settings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDatabaseComputeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.compute.settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDatabaseComputeSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.sites>['database']['compute']['settings']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.sites>['database']['compute']['settings']['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdDatabaseComputeSettingsMutationOptions<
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

export function getSitesSiteIdDatabaseMigrationsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/database/migrations', params, keyArgs] as const
}

export function getSitesSiteIdDatabaseMigrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseMigrationsQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseMigrationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.migrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseMigrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseMigrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseMigrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseMigrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseMigrationsNameQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/database/migrations/{name}', params, params2, keyArgs] as const
}

export function getSitesSiteIdDatabaseMigrationsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseMigrationsNameQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseMigrationsNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.migrations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseMigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseMigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseMigrationsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseMigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseMigrationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseMigrationsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDatabaseMigrationsDeployIdMutationKey() {
  return ['sites', '/sites/{site_id}/database/migrations/{deploy_id}', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseMigrationsDeployIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseMigrationsDeployIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.migrations(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabaseMigrationsDeployId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['post']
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
  const mutationDefaults = getPostSitesSiteIdDatabaseMigrationsDeployIdMutationOptions<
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

export function getPostSitesSiteIdDatabaseSnapshotMutationKey() {
  return ['sites', '/sites/{site_id}/database/snapshot', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['database']['snapshot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['database']['snapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).database.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabaseSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['database']['snapshot']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['database']['snapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDatabaseSnapshotMutationOptions<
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

export function getSitesSiteIdDatabaseSnapshotsQueryKey(
  params: Parameters<typeof client.sites>[0],
) {
  return ['sites', '/sites/{site_id}/database/snapshots', params] as const
}

export function getSitesSiteIdDatabaseSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['database']['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDatabaseSnapshotsQueryKey>
  >({
    queryKey: getSitesSiteIdDatabaseSnapshotsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .database.snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDatabaseSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDatabaseSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDatabaseSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDatabaseSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['database']['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDatabaseSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdDatabaseSnapshotSnapshotIdMutationKey() {
  return ['sites', '/sites/{site_id}/database/snapshot/{snapshot_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDatabaseSnapshotSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDatabaseSnapshotSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.snapshot(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDatabaseSnapshotSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdDatabaseSnapshotSnapshotIdMutationOptions<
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

export function getPostSitesSiteIdDatabaseSnapshotSnapshotIdRestoreMutationKey() {
  return ['sites', '/sites/{site_id}/database/snapshot/{snapshot_id}/restore', 'POST'] as const
}

export function getPostSitesSiteIdDatabaseSnapshotSnapshotIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDatabaseSnapshotSnapshotIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .database.snapshot(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDatabaseSnapshotSnapshotIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['database']['snapshot']>['restore']['post']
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
  const mutationDefaults = getPostSitesSiteIdDatabaseSnapshotSnapshotIdRestoreMutationOptions<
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
