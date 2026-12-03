import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getSitesQueryOptions(options?: Parameters<typeof client.sites.get>[0]) {
  return {
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sites.post>[0]
            options?: Parameters<typeof client.sites.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getSitesSiteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}', toValue(params)] as const
}

export function getSitesSiteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdMutationKey() {
  return ['sites', '/sites/{site_id}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdSslQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/ssl', toValue(params)] as const
}

export function getSitesSiteIdSslQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['ssl']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdSslQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .ssl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdSslQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['ssl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdSslQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .ssl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).ssl.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/ssl/certificates', toValue(params), keyArgs] as const
}

export function getSitesSiteIdSslCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options: Parameters<ReturnType<typeof client.sites>['ssl']['certificates']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdSslCertificatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .ssl.certificates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ssl']['certificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdSslCertificatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdSslCertificatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .ssl.certificates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{account_id}/env', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdEnvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdEnvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdEnvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client.accounts(toValue(params)).env.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sites/{site_id}/env', toValue(params), keyArgs] as const
}

export function getApiV1SitesSiteIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.sites>['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SitesSiteIdEnvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .sites(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sites>['env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SitesSiteIdEnvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1SitesSiteIdEnvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .sites(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdEnvKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{account_id}/env/{key}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAccountsAccountIdEnvKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdEnvKeyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .env(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['env']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdEnvKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdEnvKeyQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .env(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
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
      const { data, error } = await client
        .accounts(toValue(params))
        .env(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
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
      const { data, error } = await client
        .accounts(toValue(params))
        .env(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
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
      const { data, error } = await client
        .accounts(toValue(params))
        .env(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>[0]
  >,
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
        .accounts(toValue(params))
        .env(toValue(params2))
        .value(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['env']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.accounts>['env']>['value']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/functions', toValue(params), keyArgs] as const
}

export function getSitesSiteIdFunctionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['functions']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdFunctionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['functions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdFunctionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdFunctionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .functions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdFormsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/forms', toValue(params)] as const
}

export function getSitesSiteIdFormsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['forms']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdFormsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .forms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['forms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdFormsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdFormsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .forms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['forms']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .forms(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['forms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/submissions', toValue(params), keyArgs] as const
}

export function getSitesSiteIdSubmissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['submissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdSubmissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['submissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdSubmissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdSubmissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .submissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/files', toValue(params)] as const
}

export function getSitesSiteIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/assets', toValue(params)] as const
}

export function getSitesSiteIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdAssetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdAssetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).assets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
) {
  return ['sites', '/sites/{site_id}/assets/{asset_id}', toValue(params), toValue(params2)] as const
}

export function getSitesSiteIdAssetsAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdAssetsAssetIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .assets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['assets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdAssetsAssetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdAssetsAssetIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .assets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .assets(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .assets(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/assets/{asset_id}/public_signature',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdAssetsAssetIdPublicSignatureQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .assets(toValue(params2))
        .public_signature.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['assets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['assets']>['public_signature']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdAssetsAssetIdPublicSignatureQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .assets(toValue(params2))
          .public_signature.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdFilesFilePathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['files']>[0]>,
) {
  return ['sites', '/sites/{site_id}/files/{file_path}', toValue(params), toValue(params2)] as const
}

export function getSitesSiteIdFilesFilePathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdFilesFilePathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdFilesFilePathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdFilesFilePathQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.purge.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.purge.post>[0]
            options?: Parameters<typeof client.purge.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getSitesSiteIdSnippetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/snippets', toValue(params)] as const
}

export function getSitesSiteIdSnippetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['snippets']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdSnippetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .snippets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['snippets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdSnippetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdSnippetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .snippets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).snippets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/snippets/{snippet_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdSnippetsSnippetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdSnippetsSnippetIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .snippets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdSnippetsSnippetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdSnippetsSnippetIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .snippets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .snippets(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .snippets(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['snippets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['snippets']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getSitesSiteIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/metadata', toValue(params)] as const
}

export function getSitesSiteIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).metadata.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdBuildHooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/build_hooks', toValue(params)] as const
}

export function getSitesSiteIdBuildHooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['build_hooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdBuildHooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .build_hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['build_hooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdBuildHooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdBuildHooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .build_hooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).build_hooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
) {
  return ['sites', '/sites/{site_id}/build_hooks/{id}', toValue(params), toValue(params2)] as const
}

export function getSitesSiteIdBuildHooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdBuildHooksIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .build_hooks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdBuildHooksIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdBuildHooksIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .build_hooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .build_hooks(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['build_hooks']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .build_hooks(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['build_hooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['build_hooks']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/deploys', toValue(params), keyArgs] as const
}

export function getSitesSiteIdDeploysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDeploysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .deploys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deploys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeploysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deploys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDeploysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .deploys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).deploys.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/deploys/{deploy_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdDeploysDeployIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDeploysDeployIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .deploys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeploysDeployIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDeploysDeployIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .deploys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .deploys(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .deploys(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['deploys']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>) {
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
      const { data, error } = await client.deploys(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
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
        .sites(toValue(params))
        .deploys(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deploys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/builds', toValue(params), keyArgs] as const
}

export function getSitesSiteIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).builds.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdDeployedBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/deployed-branches', toValue(params)] as const
}

export function getSitesSiteIdDeployedBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['deployed-branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDeployedBranchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        ['deployed-branches'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deployed-branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeployedBranchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDeployedBranchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          ['deployed-branches'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).unlink_repo.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).enable.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).disable.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBuildsBuildIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>,
) {
  return ['builds', '/builds/{build_id}', toValue(params)] as const
}

export function getBuildsBuildIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.builds>['get']>[0],
) {
  return {
    queryKey: computed(() => getBuildsBuildIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .builds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.builds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildsBuildIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBuildsBuildIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .builds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>) {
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
      const { data, error } = await client.builds(toValue(params)).log.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>) {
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
      const { data, error } = await client.builds(toValue(params)).start.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountIdBuildsStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{account_id}', '/{account_id}/builds/status', toValue(params)] as const
}

export function getAccountIdBuildsStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['builds']['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountIdBuildsStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).builds.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['builds']['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountIdBuildsStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountIdBuildsStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).builds.status.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdDnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/dns', toValue(params)] as const
}

export function getSitesSiteIdDnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['dns']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .dns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['dns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .dns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).dns.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).rollback.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeploysDeployIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
) {
  return ['deploys', '/deploys/{deploy_id}', toValue(params)] as const
}

export function getDeploysDeployIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: Parameters<ReturnType<typeof client.deploys>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeploysDeployIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .deploys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeploysDeployIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeploysDeployIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .deploys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDeploysDeployIdMutationKey() {
  return ['deploys', '/deploys/{deploy_id}', 'DELETE'] as const
}

export function getDeleteDeploysDeployIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>) {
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
      const { data, error } = await client.deploys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeploysDeployId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deploys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>) {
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
      const { data, error } = await client.deploys(toValue(params)).lock.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>) {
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
      const { data, error } = await client.deploys(toValue(params)).unlock.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['files']>[0]>,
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
      const { data, error } = await client
        .deploys(toValue(params))
        .files(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['functions']>[0]>,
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
      const { data, error } = await client
        .deploys(toValue(params))
        .functions(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['functions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.deploys>['functions']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.deploys>['functions']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['server']>[0]>,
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
      const { data, error } = await client
        .deploys(toValue(params))
        .server(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['server']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['edge_functions']>[0]>,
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
        .deploys(toValue(params))
        .edge_functions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.deploys>['edge_functions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
  options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms/{form_id}/submissions', toValue(params), keyArgs] as const
}

export function getFormsFormIdSubmissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
  options?: Parameters<ReturnType<typeof client.forms>['submissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormsFormIdSubmissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .forms(toValue(params))
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.forms>['submissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormsFormIdSubmissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFormsFormIdSubmissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .forms(toValue(params))
          .submissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHooksQueryKey(options: Parameters<typeof client.hooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hooks', '/hooks', keyArgs] as const
}

export function getHooksQueryOptions(options: Parameters<typeof client.hooks.get>[0]) {
  return {
    queryKey: getHooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHooks<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
          ReturnType<typeof getHooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hooks.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hooks.post>[0]
            options: Parameters<typeof client.hooks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getHooksHookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
) {
  return ['hooks', '/hooks/{hook_id}', toValue(params)] as const
}

export function getHooksHookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: Parameters<ReturnType<typeof client.hooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getHooksHookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHooksHookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHooksHookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHooksHookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutHooksHookIdMutationKey() {
  return ['hooks', '/hooks/{hook_id}', 'PUT'] as const
}

export function getPutHooksHookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>) {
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
      const { data, error } = await client.hooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHooksHookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>) {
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
      const { data, error } = await client.hooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHooksHookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>) {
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
      const { data, error } = await client.hooks(toValue(params)).enable.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getHooksTypesQueryOptions(options?: Parameters<typeof client.hooks.types.get>[0]) {
  return {
    queryKey: getHooksTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hooks.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHooksTypes<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hooks.types.get>>, { error: null }>['data'],
          ReturnType<typeof getHooksTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hooks.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHooksTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hooks.types.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.tickets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.tickets.post>[0]
            options: Parameters<typeof client.oauth.tickets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.oauth.tickets>[0]>,
) {
  return ['oauth', '/oauth/tickets/{ticket_id}', toValue(params)] as const
}

export function getOauthTicketsTicketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.oauth.tickets>[0]>,
  options?: Parameters<ReturnType<typeof client.oauth.tickets>['get']>[0],
) {
  return {
    queryKey: computed(() => getOauthTicketsTicketIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth
        .tickets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.oauth.tickets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth.tickets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauthTicketsTicketIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOauthTicketsTicketIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth
          .tickets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.oauth.tickets>[0]>) {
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
      const { data, error } = await client.oauth
        .tickets(toValue(params))
        .exchange.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.oauth.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeployKeysQueryOptions(options?: Parameters<typeof client.deploy_keys.get>[0]) {
  return {
    queryKey: getDeployKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeployKeys<
  TData = Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.deploy_keys.get>>, { error: null }>['data'],
          ReturnType<typeof getDeployKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploy_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeployKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy_keys.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deploy_keys.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deploy_keys.post>[0]
            options?: Parameters<typeof client.deploy_keys.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDeployKeysKeyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy_keys>[0]>,
) {
  return ['deploy_keys', '/deploy_keys/{key_id}', toValue(params)] as const
}

export function getDeployKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy_keys>[0]>,
  options?: Parameters<ReturnType<typeof client.deploy_keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeployKeysKeyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .deploy_keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploy_keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy_keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeployKeysKeyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .deploy_keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploy_keys>[0]>) {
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
      const { data, error } = await client.deploy_keys(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploy_keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{account_slug}', '/{account_slug}/sites', toValue(params), keyArgs] as const
}

export function getAccountSlugSitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['sites']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountSlugSitesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountSlugSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['sites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountSlugSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountSlugSitesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).sites.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountSlugSitesMutationKey() {
  return ['{account_slug}', '/{account_slug}/sites', 'POST'] as const
}

export function getPostAccountSlugSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSlugSites<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['sites']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountSlugMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{account_slug}', '/{account_slug}/members', toValue(params)] as const
}

export function getAccountSlugMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountSlugMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountSlugMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountSlugMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountSlugMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).members.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
) {
  return [
    '{account_slug}',
    '/{account_slug}/members/{member_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountSlugMembersMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountSlugMembersMemberIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountSlugMembersMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountSlugMembersMemberIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .members(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBillingPaymentMethodsQueryOptions(
  options?: Parameters<typeof client.billing.payment_methods.get>[0],
) {
  return {
    queryKey: getBillingPaymentMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billing.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.billing.payment_methods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillingPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillingPaymentMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billing.payment_methods.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsTypesQueryKey() {
  return ['accounts', '/accounts/types'] as const
}

export function getAccountsTypesQueryOptions(
  options?: Parameters<typeof client.accounts.types.get>[0],
) {
  return {
    queryKey: getAccountsTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.types.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.types.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{account_id}', toValue(params)] as const
}

export function getAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{account_id}', 'PUT'] as const
}

export function getPutAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client.accounts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{account_id}/audit', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdAuditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['audit']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdAuditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .audit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['audit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdAuditQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdAuditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .audit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentRunnersQueryKey(options: Parameters<typeof client.agent_runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent_runners', '/agent_runners', keyArgs] as const
}

export function getAgentRunnersQueryOptions(
  options: Parameters<typeof client.agent_runners.get>[0],
) {
  return {
    queryKey: getAgentRunnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agent_runners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAgentRunners<
  TData = Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent_runners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.agent_runners.get>>, { error: null }>['data'],
          ReturnType<typeof getAgentRunnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.agent_runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgentRunnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agent_runners.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.agent_runners.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.agent_runners.post>[0]
            options: Parameters<typeof client.agent_runners.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).agent_runners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
) {
  return ['agent_runners', '/agent_runners/{agent_runner_id}', toValue(params)] as const
}

export function getAgentRunnersAgentRunnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: Parameters<ReturnType<typeof client.agent_runners>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentRunnersAgentRunnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent_runners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunnersAgentRunnerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentRunnersAgentRunnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent_runners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>) {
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
      const { data, error } = await client.agent_runners(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>) {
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
      const { data, error } = await client.agent_runners(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>) {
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
      const { data, error } = await client.agent_runners(toValue(params)).stop.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/diff',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAgentRunnersAgentRunnerIdDiffQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: Parameters<ReturnType<typeof client.agent_runners>['diff']['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentRunnersAgentRunnerIdDiffQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent_runners(toValue(params))
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['diff']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunnersAgentRunnerIdDiffQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentRunnersAgentRunnerIdDiffQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent_runners(toValue(params))
          .diff.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>) {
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
      const { data, error } = await client
        .agent_runners(toValue(params))
        .archive.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAgentRunnersAgentRunnerIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: Parameters<ReturnType<typeof client.agent_runners>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentRunnersAgentRunnerIdSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent_runners(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent_runners>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentRunnersAgentRunnerIdSessionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent_runners(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>) {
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
      const { data, error } = await client
        .agent_runners(toValue(params))
        .sessions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
) {
  return [
    'agent_runners',
    '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent_runners(toValue(params))
        .sessions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.agent_runners>['sessions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent_runners(toValue(params))
          .sessions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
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
        .agent_runners(toValue(params))
        .sessions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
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
        .agent_runners(toValue(params))
        .sessions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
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
        .agent_runners(toValue(params))
        .sessions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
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
        .agent_runners(toValue(params))
        .sessions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.agent_runners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent_runners>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.submissions>[0]>,
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/{submission_id}', toValue(params), keyArgs] as const
}

export function getSubmissionsSubmissionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.submissions>[0]>,
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubmissionsSubmissionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .submissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.submissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubmissionsSubmissionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .submissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.submissions>[0]>) {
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
      const { data, error } = await client.submissions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.submissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdServiceInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/service-instances', toValue(params)] as const
}

export function getSitesSiteIdServiceInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['service-instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdServiceInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        ['service-instances'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['service-instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdServiceInstancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdServiceInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          ['service-instances'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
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
        .sites(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
) {
  return [
    'sites',
    '/sites/{site_id}/services/{addon}/instances/{instance_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSitesSiteIdServicesAddonInstancesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .services(toValue(params2))
        .instances(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSitesSiteIdServicesAddonInstancesInstanceIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .services(toValue(params2))
          .instances(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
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
        .sites(toValue(params))
        .services(toValue(params2))
        .instances(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['services']>['instances']
              >['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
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
        .sites(toValue(params))
        .services(toValue(params2))
        .instances(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['services']>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['identity']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0]
  >,
) {
  return [
    'sites',
    '/sites/{site_id}/identity/{identity_id}/users/{user_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSitesSiteIdIdentityIdentityIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['identity']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .identity(toValue(params2))
        .users(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['identity']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.sites>['identity']>['users']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSitesSiteIdIdentityIdentityIdUsersUserIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .identity(toValue(params2))
          .users(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['identity']>[0]>,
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
        .sites(toValue(params))
        .identity(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['identity']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getServicesIndexQueryOptions(options?: Parameters<typeof client.services.get>[0]) {
  return {
    queryKey: getServicesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          ReturnType<typeof getServicesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicesAddonNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
) {
  return ['services', '/services/{addonName}', toValue(params)] as const
}

export function getServicesAddonNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesAddonNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServicesAddonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesAddonNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServicesAddonNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicesAddonNameManifestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
) {
  return ['services', '/services/{addonName}/manifest', toValue(params)] as const
}

export function getServicesAddonNameManifestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['manifest']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesAddonNameManifestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['manifest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesAddonNameManifestQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesAddonNameManifestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .manifest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions(options?: Parameters<typeof client.user.get>[0]) {
  return {
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdTrafficSplitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/traffic_splits', toValue(params)] as const
}

export function getSitesSiteIdTrafficSplitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['traffic_splits']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdTrafficSplitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .traffic_splits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['traffic_splits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdTrafficSplitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdTrafficSplitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .traffic_splits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).traffic_splits.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/traffic_splits/{split_test_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdTrafficSplitsSplitTestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdTrafficSplitsSplitTestIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .traffic_splits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdTrafficSplitsSplitTestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdTrafficSplitsSplitTestIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .traffic_splits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .traffic_splits(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['traffic_splits']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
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
        .sites(toValue(params))
        .traffic_splits(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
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
        .sites(toValue(params))
        .traffic_splits(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['traffic_splits']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDnsZonesQueryOptions(options?: Parameters<typeof client.dns_zones.get>[0]) {
  return {
    queryKey: getDnsZonesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns_zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDnsZones<
  TData = Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_zones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dns_zones.get>>, { error: null }>['data'],
          ReturnType<typeof getDnsZonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns_zones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDnsZonesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns_zones.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dns_zones.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dns_zones.post>[0]
            options?: Parameters<typeof client.dns_zones.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDnsZonesZoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
) {
  return ['dns_zones', '/dns_zones/{zone_id}', toValue(params)] as const
}

export function getDnsZonesZoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: Parameters<ReturnType<typeof client.dns_zones>['get']>[0],
) {
  return {
    queryKey: computed(() => getDnsZonesZoneIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dns_zones(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDnsZonesZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns_zones>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsZonesZoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dns_zones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDnsZonesZoneIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dns_zones(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>) {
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
      const { data, error } = await client.dns_zones(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>) {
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
      const { data, error } = await client.dns_zones(toValue(params)).transfer.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
) {
  return ['dns_zones', '/dns_zones/{zone_id}/dns_records', toValue(params)] as const
}

export function getDnsZonesZoneIdDnsRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: Parameters<ReturnType<typeof client.dns_zones>['dns_records']['get']>[0],
) {
  return {
    queryKey: computed(() => getDnsZonesZoneIdDnsRecordsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dns_zones(toValue(params))
        .dns_records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsZonesZoneIdDnsRecordsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDnsZonesZoneIdDnsRecordsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dns_zones(toValue(params))
          .dns_records.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>) {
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
      const { data, error } = await client
        .dns_zones(toValue(params))
        .dns_records.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0]>,
) {
  return [
    'dns_zones',
    '/dns_zones/{zone_id}/dns_records/{dns_record_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dns_zones(toValue(params))
        .dns_records(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dns_zones>['dns_records']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDnsZonesZoneIdDnsRecordsDnsRecordIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dns_zones(toValue(params))
          .dns_records(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0]>,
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
        .dns_zones(toValue(params))
        .dns_records(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns_zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns_zones>['dns_records']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/dev_servers', toValue(params), keyArgs] as const
}

export function getSitesSiteIdDevServersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['dev_servers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDevServersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .dev_servers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dev_servers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDevServersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDevServersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .dev_servers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).dev_servers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).dev_servers.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_servers']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/dev_servers/{dev_server_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdDevServersDevServerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_servers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDevServersDevServerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .dev_servers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_servers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_servers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDevServersDevServerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDevServersDevServerIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .dev_servers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_servers']>[0]>,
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
        .sites(toValue(params))
        .dev_servers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_servers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['dev_servers']>['state']['post']
              >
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdDevServerHooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/dev_server_hooks', toValue(params)] as const
}

export function getSitesSiteIdDevServerHooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['dev_server_hooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDevServerHooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .dev_server_hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDevServerHooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDevServerHooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .dev_server_hooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .dev_server_hooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
) {
  return [
    'sites',
    '/sites/{site_id}/dev_server_hooks/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdDevServerHooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDevServerHooksIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .dev_server_hooks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['dev_server_hooks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDevServerHooksIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDevServerHooksIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .dev_server_hooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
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
        .sites(toValue(params))
        .dev_server_hooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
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
        .sites(toValue(params))
        .dev_server_hooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['dev_server_hooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAiGatewayProvidersQueryOptions(
  options?: Parameters<(typeof client)['ai-gateway']['providers']['get']>[0],
) {
  return {
    queryKey: getAiGatewayProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ai-gateway'].providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['ai-gateway']['providers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAiGatewayProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ai-gateway']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAiGatewayProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ai-gateway'].providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdAiGatewayTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/ai-gateway/token', toValue(params)] as const
}

export function getSitesSiteIdAiGatewayTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdAiGatewayTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        ['ai-gateway'].token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['ai-gateway']['token']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdAiGatewayTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdAiGatewayTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          ['ai-gateway'].token.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdAiGatewayTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{account_id}/ai-gateway/token', toValue(params)] as const
}

export function getAccountsAccountIdAiGatewayTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdAiGatewayTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        ['ai-gateway'].token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['ai-gateway']['token']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdAiGatewayTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdAiGatewayTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          ['ai-gateway'].token.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/database', toValue(params), keyArgs] as const
}

export function getSitesSiteIdDatabaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDatabaseQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDatabaseQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).database.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).database.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .database.branch.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdDatabaseBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/database/branches', toValue(params)] as const
}

export function getSitesSiteIdDatabaseBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDatabaseBranchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseBranchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDatabaseBranchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseBranchBranchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{site_id}/database/branch/{branch_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSitesSiteIdDatabaseBranchBranchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSitesSiteIdDatabaseBranchBranchIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.branch(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['database']['branch']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseBranchBranchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSitesSiteIdDatabaseBranchBranchIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.branch(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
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
        .sites(toValue(params))
        .database.branch(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['database']['branch']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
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
        .sites(toValue(params))
        .database.branch(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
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
        .sites(toValue(params))
        .database.branch(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['branch']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/database/compute/settings', toValue(params)] as const
}

export function getSitesSiteIdDatabaseComputeSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<
    ReturnType<typeof client.sites>['database']['compute']['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDatabaseComputeSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.compute.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sites>['database']['compute']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseComputeSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDatabaseComputeSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.compute.settings.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
        .sites(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
        .sites(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.sites>['database']['compute']['settings']['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/database/migrations', toValue(params), keyArgs] as const
}

export function getSitesSiteIdDatabaseMigrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['migrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDatabaseMigrationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.migrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['migrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseMigrationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDatabaseMigrationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.migrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdDatabaseMigrationsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{site_id}/database/migrations/{name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSitesSiteIdDatabaseMigrationsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSitesSiteIdDatabaseMigrationsNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.migrations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['database']['migrations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseMigrationsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSitesSiteIdDatabaseMigrationsNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.migrations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0]
  >,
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
        .sites(toValue(params))
        .database.migrations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sites>['database']['migrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .database.snapshot.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{site_id}/database/snapshots', toValue(params)] as const
}

export function getSitesSiteIdDatabaseSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['database']['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDatabaseSnapshotsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .database.snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['database']['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDatabaseSnapshotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDatabaseSnapshotsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .database.snapshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0]>,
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
        .sites(toValue(params))
        .database.snapshot(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0]>,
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
        .sites(toValue(params))
        .database.snapshot(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['database']['snapshot']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sites>['database']['snapshot']
                >['restore']['post']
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
        { mutationFn?: unknown }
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
