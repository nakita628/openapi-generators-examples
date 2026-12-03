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

export function getAppsKey() {
  return ['apps'] as const
}

export function getCustomGatewayKey() {
  return ['custom-gateway'] as const
}

export function getDeveloperAccountsKey() {
  return ['developerAccounts'] as const
}

export function getDevelopersKey() {
  return ['developers'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getMarketsKey() {
  return ['markets'] as const
}

export function getOwnershipKey() {
  return ['ownership'] as const
}

export function getPermissionKey() {
  return ['permission'] as const
}

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getStripeGatewayKey() {
  return ['stripe-gateway'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getUserAccountsKey() {
  return ['userAccounts'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppsMutationKey() {
  return ['apps', '/apps', 'POST'] as const
}

export function getPostAppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.apps.post>[0]
      options: Parameters<typeof client.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.apps.post>[0]
          options: Parameters<typeof client.apps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsBySafeNameSafeNameQueryKey(
  params: Parameters<typeof client.apps.bySafeName>[0],
  options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/bySafeName/{safeName}', params, keyArgs] as const
}

export function getAppsBySafeNameSafeNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.bySafeName>[0],
  options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsBySafeNameSafeNameQueryKey>
  >({
    queryKey: getAppsBySafeNameSafeNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps
        .bySafeName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppsBySafeNameSafeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.bySafeName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsBySafeNameSafeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppsBySafeNameSafeNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsBySafeNameSafeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.bySafeName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsBySafeNameSafeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppsBySafeNameSafeNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppsTextSearchQueryKey(
  options: Parameters<typeof client.apps.textSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/textSearch', keyArgs] as const
}

export function getAppsTextSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.textSearch.get>>['error'], null>,
>(options: Parameters<typeof client.apps.textSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsTextSearchQueryKey>
  >({
    queryKey: getAppsTextSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.textSearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsTextSearch<
  TData = Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.textSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsTextSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.textSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppsTextSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsTextSearch<
  TData = Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.textSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsTextSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.textSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppsTextSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsVersionsQueryKey(options?: Parameters<typeof client.apps.versions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/versions', keyArgs] as const
}

export function getAppsVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsVersionsQueryKey>
  >({
    queryKey: getAppsVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsVersions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsVersions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsAppIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}', params, keyArgs] as const
}

export function getAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQueryKey>
  >({
    queryKey: getAppsAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAppsAppIdMutationKey() {
  return ['apps', '/apps/{appId}', 'DELETE'] as const
}

export function getDeleteAppsAppIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
          options: Parameters<ReturnType<typeof client.apps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdLiveMutationKey() {
  return ['apps', '/apps/{appId}/live', 'POST'] as const
}

export function getPostAppsAppIdLiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['live']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['live']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['live']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['live']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).live.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdLive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['live']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['live']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.apps>['live']['post']>[0]
          options: Parameters<ReturnType<typeof client.apps>['live']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdLiveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdPublishMutationKey() {
  return ['apps', '/apps/{appId}/publish', 'POST'] as const
}

export function getPostAppsAppIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['publish']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.apps>['publish']['post']>[0]
          options: Parameters<ReturnType<typeof client.apps>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPublishMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppIdVersionsVersionQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/versions/{version}', params, params2, keyArgs] as const
}

export function getAppsAppIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdVersionsVersionQueryKey>
  >({
    queryKey: getAppsAppIdVersionsVersionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppsAppIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppsAppIdVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsAppIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppsAppIdVersionsVersionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppsAppIdVersionsVersionMutationKey() {
  return ['apps', '/apps/{appId}/versions/{version}', 'POST'] as const
}

export function getPostAppsAppIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).versions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdVersionsVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdVersionsVersionMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdVersionsVersionMutationKey() {
  return ['apps', '/apps/{appId}/versions/{version}', 'DELETE'] as const
}

export function getDeleteAppsAppIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdVersionsVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdVersionsVersionMutationOptions<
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

export function getPatchAppsAppIdVersionsVersionMutationKey() {
  return ['apps', '/apps/{appId}/versions/{version}', 'PATCH'] as const
}

export function getPatchAppsAppIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppsAppIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).versions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppsAppIdVersionsVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAppsAppIdVersionsVersionMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdVersionsVersionStatusMutationKey() {
  return ['apps', '/apps/{appId}/versions/{version}/status', 'POST'] as const
}

export function getPostAppsAppIdVersionsVersionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdVersionsVersionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).versions(params2).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdVersionsVersionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apps>['versions']>['status']['post']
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
  const mutationDefaults = getPostAppsAppIdVersionsVersionStatusMutationOptions<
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

export function getPostCustomGatewayPaymentOwnershipIdMutationKey() {
  return ['custom-gateway', '/custom-gateway/payment/{ownershipId}', 'POST'] as const
}

export function getPostCustomGatewayPaymentOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-gateway']['payment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>[0]
      options: Parameters<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomGatewayPaymentOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-gateway'].payment(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomGatewayPaymentOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-gateway']['payment']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>[0]
          options: Parameters<ReturnType<(typeof client)['custom-gateway']['payment']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomGatewayPaymentOwnershipIdMutationOptions<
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

export function getPostCustomGatewayRefundOwnershipIdMutationKey() {
  return ['custom-gateway', '/custom-gateway/refund/{ownershipId}', 'POST'] as const
}

export function getPostCustomGatewayRefundOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-gateway']['refund']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>[0]
      options: Parameters<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomGatewayRefundOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-gateway'].refund(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomGatewayRefundOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-gateway']['refund']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>[0]
          options: Parameters<ReturnType<(typeof client)['custom-gateway']['refund']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomGatewayRefundOwnershipIdMutationOptions<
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

export function getDeveloperAccountsQueryKey(
  options?: Parameters<typeof client.developerAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['developerAccounts', '/developerAccounts', keyArgs] as const
}

export function getDeveloperAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.developerAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developerAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.developerAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.developerAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeveloperAccountsQueryKey>
  >({
    queryKey: getDeveloperAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.developerAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeveloperAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.developerAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developerAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developerAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeveloperAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developerAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeveloperAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeveloperAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.developerAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developerAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developerAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeveloperAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developerAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeveloperAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeveloperAccountsDeveloperAccountIdQueryKey(
  params: Parameters<typeof client.developerAccounts>[0],
) {
  return ['developerAccounts', '/developerAccounts/{developerAccountId}', params] as const
}

export function getDeveloperAccountsDeveloperAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.developerAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeveloperAccountsDeveloperAccountIdQueryKey>
  >({
    queryKey: getDeveloperAccountsDeveloperAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .developerAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeveloperAccountsDeveloperAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeveloperAccountsDeveloperAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developerAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeveloperAccountsDeveloperAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeveloperAccountsDeveloperAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeveloperAccountsDeveloperAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developerAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeveloperAccountsDeveloperAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeveloperAccountsDeveloperAccountIdMutationKey() {
  return ['developerAccounts', '/developerAccounts/{developerAccountId}', 'POST'] as const
}

export function getPostDeveloperAccountsDeveloperAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developerAccounts>['post']>[0]
      options: Parameters<ReturnType<typeof client.developerAccounts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeveloperAccountsDeveloperAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developerAccounts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeveloperAccountsDeveloperAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developerAccounts>['post']>[0]
          options: Parameters<ReturnType<typeof client.developerAccounts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeveloperAccountsDeveloperAccountIdMutationOptions<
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

export function getDeleteDeveloperAccountsDeveloperAccountIdMutationKey() {
  return ['developerAccounts', '/developerAccounts/{developerAccountId}', 'DELETE'] as const
}

export function getDeleteDeveloperAccountsDeveloperAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developerAccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.developerAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeveloperAccountsDeveloperAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developerAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeveloperAccountsDeveloperAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developerAccounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.developerAccounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeveloperAccountsDeveloperAccountIdMutationOptions<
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

export function getPatchDeveloperAccountsDeveloperAccountIdMutationKey() {
  return ['developerAccounts', '/developerAccounts/{developerAccountId}', 'PATCH'] as const
}

export function getPatchDeveloperAccountsDeveloperAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developerAccounts>['patch']>[0]
      options: Parameters<ReturnType<typeof client.developerAccounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDeveloperAccountsDeveloperAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developerAccounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeveloperAccountsDeveloperAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developerAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developerAccounts>['patch']>[0]
          options: Parameters<ReturnType<typeof client.developerAccounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDeveloperAccountsDeveloperAccountIdMutationOptions<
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

export function getDevelopersQueryKey(options?: Parameters<typeof client.developers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['developers', '/developers', keyArgs] as const
}

export function getDevelopersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(options?: Parameters<typeof client.developers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevelopersQueryKey>
  >({
    queryKey: getDevelopersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.developers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevelopersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevelopersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevelopersDeveloperIdQueryKey(params: Parameters<typeof client.developers>[0]) {
  return ['developers', '/developers/{developerId}', params] as const
}

export function getDevelopersDeveloperIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: Parameters<ReturnType<typeof client.developers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevelopersDeveloperIdQueryKey>
  >({
    queryKey: getDevelopersDeveloperIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .developers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevelopersDeveloperId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersDeveloperIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevelopersDeveloperIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevelopersDeveloperId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevelopersDeveloperIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.developers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevelopersDeveloperIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDevelopersDeveloperIdMutationKey() {
  return ['developers', '/developers/{developerId}', 'POST'] as const
}

export function getPostDevelopersDeveloperIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.developers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevelopersDeveloperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevelopersDeveloperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developers>['post']>[0]
          options?: Parameters<ReturnType<typeof client.developers>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevelopersDeveloperIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDevelopersDeveloperIdMutationKey() {
  return ['developers', '/developers/{developerId}', 'DELETE'] as const
}

export function getDeleteDevelopersDeveloperIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.developers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevelopersDeveloperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDevelopersDeveloperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.developers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDevelopersDeveloperIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDevelopersDeveloperIdMutationKey() {
  return ['developers', '/developers/{developerId}', 'PATCH'] as const
}

export function getPatchDevelopersDeveloperIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.developers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.developers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.developers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.developers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDevelopersDeveloperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.developers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDevelopersDeveloperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.developers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.developers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.developers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.developers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.developers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDevelopersDeveloperIdMutationOptions<TError, TOnMutateResult>(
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

export function getEventsEventIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{eventId}', params] as const
}

export function getEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdQueryKey>
  >({
    queryKey: getEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesByIdOrUrlQueryKey(
  options: Parameters<typeof client.files.byIdOrUrl.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/byIdOrUrl', keyArgs] as const
}

export function getFilesByIdOrUrlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>['error'], null>,
>(options: Parameters<typeof client.files.byIdOrUrl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesByIdOrUrlQueryKey>
  >({
    queryKey: getFilesByIdOrUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.byIdOrUrl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesByIdOrUrl<
  TData = Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesByIdOrUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.byIdOrUrl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFilesByIdOrUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesByIdOrUrl<
  TData = Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesByIdOrUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.byIdOrUrl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFilesByIdOrUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesDownloadQueryKey(options: Parameters<typeof client.files.download.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/download', keyArgs] as const
}

export function getFilesDownloadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.download.get>>['error'], null>,
>(options: Parameters<typeof client.files.download.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesDownloadQueryKey>
  >({
    queryKey: getFilesDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesDownload<
  TData = Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFilesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesDownload<
  TData = Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFilesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesUrlMutationKey() {
  return ['files', '/files/url', 'POST'] as const
}

export function getPostFilesUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.url.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.files.url.post>[0]
      options: Parameters<typeof client.files.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.files.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.url.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.files.url.post>[0]
          options: Parameters<typeof client.files.url.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketsThisQueryKey() {
  return ['markets', '/markets/this'] as const
}

export function getMarketsThisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markets.this.get>>['error'], null>,
>(options?: Parameters<typeof client.markets.this.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketsThisQueryKey>
  >({
    queryKey: getMarketsThisQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.markets.this.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketsThis<
  TData = Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markets.this.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketsThisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.markets.this.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketsThisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketsThis<
  TData = Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markets.this.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketsThisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.markets.this.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketsThisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOwnershipQueryKey(options?: Parameters<typeof client.ownership.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ownership', '/ownership', keyArgs] as const
}

export function getOwnershipQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.get>>['error'], null>,
>(options?: Parameters<typeof client.ownership.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOwnershipQueryKey>
  >({
    queryKey: getOwnershipQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ownership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOwnership<
  TData = Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ownership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOwnershipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOwnership<
  TData = Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ownership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOwnershipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOwnershipInstallMutationKey() {
  return ['ownership', '/ownership/install', 'POST'] as const
}

export function getPostOwnershipInstallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ownership.install.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.ownership.install.post>[0]
      options: Parameters<typeof client.ownership.install.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOwnershipInstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ownership.install.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnershipInstall<
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ownership.install.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.ownership.install.post>[0]
          options: Parameters<typeof client.ownership.install.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOwnershipInstallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOwnershipUninstallOwnershipIdMutationKey() {
  return ['ownership', '/ownership/uninstall/{ownershipId}', 'POST'] as const
}

export function getPostOwnershipUninstallOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ownership.uninstall>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ownership.uninstall>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ownership.uninstall>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ownership.uninstall>['post']>[0]
      options: Parameters<ReturnType<typeof client.ownership.uninstall>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOwnershipUninstallOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ownership.uninstall(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnershipUninstallOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ownership.uninstall>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ownership.uninstall>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ownership.uninstall>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ownership.uninstall>['post']>[0]
          options: Parameters<ReturnType<typeof client.ownership.uninstall>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOwnershipUninstallOwnershipIdMutationOptions<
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

export function getOwnershipOwnershipIdQueryKey(params: Parameters<typeof client.ownership>[0]) {
  return ['ownership', '/ownership/{ownershipId}', params] as const
}

export function getOwnershipOwnershipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ownership>[0],
  options?: Parameters<ReturnType<typeof client.ownership>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnershipOwnershipIdQueryKey>
  >({
    queryKey: getOwnershipOwnershipIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ownership(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOwnershipOwnershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ownership>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnershipOwnershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ownership>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOwnershipOwnershipIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnershipOwnershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ownership>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnershipOwnershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ownership>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOwnershipOwnershipIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOwnershipOwnershipIdMutationKey() {
  return ['ownership', '/ownership/{ownershipId}', 'POST'] as const
}

export function getPostOwnershipOwnershipIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ownership>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ownership>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ownership>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ownership>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOwnershipOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ownership(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnershipOwnershipId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ownership>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ownership>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ownership>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ownership>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOwnershipOwnershipIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchOwnershipOwnershipIdMutationKey() {
  return ['ownership', '/ownership/{ownershipId}', 'PATCH'] as const
}

export function getPatchOwnershipOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ownership>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ownership>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ownership>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ownership>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOwnershipOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ownership(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOwnershipOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ownership>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ownership>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ownership>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ownership>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOwnershipOwnershipIdMutationOptions<TError, TOnMutateResult>(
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

export function getPermissionAppsAppIdQueryKey(
  params: Parameters<typeof client.permission.apps>[0],
  options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permission', '/permission/apps/{appId}', params, keyArgs] as const
}

export function getPermissionAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permission.apps>[0],
  options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionAppsAppIdQueryKey>
  >({
    queryKey: getPermissionAppsAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permission
        .apps(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permission.apps>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPermissionAppsAppIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePermissionAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permission.apps>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPermissionAppsAppIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPermissionAppsAppIdMutationKey() {
  return ['permission', '/permission/apps/{appId}', 'POST'] as const
}

export function getPostPermissionAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.permission.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permission.apps>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.permission.apps>['post']>[0]
      options: Parameters<ReturnType<typeof client.permission.apps>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permission.apps(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPermissionAppsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.permission.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permission.apps>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.permission.apps>['post']>[0]
          options: Parameters<ReturnType<typeof client.permission.apps>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPermissionAppsAppIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePermissionAppsAppIdMutationKey() {
  return ['permission', '/permission/apps/{appId}', 'DELETE'] as const
}

export function getDeletePermissionAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.permission.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permission.apps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.permission.apps>['delete']>[0]
      options: Parameters<ReturnType<typeof client.permission.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permission.apps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissionAppsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permission.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.permission.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permission.apps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.permission.apps>['delete']>[0]
          options: Parameters<ReturnType<typeof client.permission.apps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePermissionAppsAppIdMutationOptions<TError, TOnMutateResult>(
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

export function getReviewsQueryKey(options?: Parameters<typeof client.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews', keyArgs] as const
}

export function getReviewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(options?: Parameters<typeof client.reviews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsQueryKey>
  >({
    queryKey: getReviewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReviews<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReviewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReviews<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReviewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReviewsMutationKey() {
  return ['reviews', '/reviews', 'POST'] as const
}

export function getPostReviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.reviews.post>[0]
      options: Parameters<typeof client.reviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.reviews.post>[0]
          options: Parameters<typeof client.reviews.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReviewsReviewIdQueryKey(params: Parameters<typeof client.reviews>[0]) {
  return ['reviews', '/reviews/{reviewId}', params] as const
}

export function getReviewsReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: Parameters<ReturnType<typeof client.reviews>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsReviewIdQueryKey>
  >({
    queryKey: getReviewsReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReviewsReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReviewsReviewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReviewsReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReviewsReviewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReviewsReviewIdMutationKey() {
  return ['reviews', '/reviews/{reviewId}', 'POST'] as const
}

export function getPostReviewsReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reviews>['post']>[0]
      options: Parameters<ReturnType<typeof client.reviews>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reviews>['post']>[0]
          options: Parameters<ReturnType<typeof client.reviews>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReviewsReviewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReviewsReviewIdMutationKey() {
  return ['reviews', '/reviews/{reviewId}', 'DELETE'] as const
}

export function getDeleteReviewsReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reviews>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reviews>['delete']>[0]
      options: Parameters<ReturnType<typeof client.reviews>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReviewsReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reviews>['delete']>[0]
          options: Parameters<ReturnType<typeof client.reviews>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReviewsReviewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchReviewsReviewIdMutationKey() {
  return ['reviews', '/reviews/{reviewId}', 'PATCH'] as const
}

export function getPatchReviewsReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reviews>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reviews>['patch']>[0]
      options: Parameters<ReturnType<typeof client.reviews>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReviewsReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reviews>['patch']>[0]
          options: Parameters<ReturnType<typeof client.reviews>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchReviewsReviewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStatsIncrementFieldMutationKey() {
  return ['stats', '/stats/increment/{field}', 'POST'] as const
}

export function getPostStatsIncrementFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.increment>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stats.increment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats.increment>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stats.increment>['post']>[0]
      options: Parameters<ReturnType<typeof client.stats.increment>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatsIncrementFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stats.increment(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatsIncrementField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats.increment>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stats.increment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats.increment>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stats.increment>['post']>[0]
          options: Parameters<ReturnType<typeof client.stats.increment>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatsIncrementFieldMutationOptions<TError, TOnMutateResult>(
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

export function getStatsSeriesPeriodFieldsQueryKey(
  params: Parameters<typeof client.stats.series>[0],
  params2: Parameters<ReturnType<typeof client.stats.series>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/series/{period}/{fields}', params, params2, keyArgs] as const
}

export function getStatsSeriesPeriodFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.series>[0],
  params2: Parameters<ReturnType<typeof client.stats.series>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsSeriesPeriodFieldsQueryKey>
  >({
    queryKey: getStatsSeriesPeriodFieldsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats
        .series(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsSeriesPeriodFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.series>[0],
  params2: Parameters<ReturnType<typeof client.stats.series>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeriesPeriodFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsSeriesPeriodFieldsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsSeriesPeriodFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.series>[0],
  params2: Parameters<ReturnType<typeof client.stats.series>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsSeriesPeriodFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsSeriesPeriodFieldsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsTotalQueryKey(options: Parameters<typeof client.stats.total.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/total', keyArgs] as const
}

export function getStatsTotalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.total.get>>['error'], null>,
>(options: Parameters<typeof client.stats.total.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsTotalQueryKey>
  >({
    queryKey: getStatsTotalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.total.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsTotal<
  TData = Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.total.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatsTotalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsTotal<
  TData = Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.total.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatsTotalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStripeGatewayDeveloperDeveloperIdAccountsQueryKey(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
) {
  return ['stripe-gateway', '/stripe-gateway/developer/{developerId}/accounts', params] as const
}

export function getStripeGatewayDeveloperDeveloperIdAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStripeGatewayDeveloperDeveloperIdAccountsQueryKey>
  >({
    queryKey: getStripeGatewayDeveloperDeveloperIdAccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stripe-gateway']
        .developer(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStripeGatewayDeveloperDeveloperIdAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStripeGatewayDeveloperDeveloperIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStripeGatewayDeveloperDeveloperIdAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStripeGatewayDeveloperDeveloperIdAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStripeGatewayDeveloperDeveloperIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStripeGatewayDeveloperDeveloperIdAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStripeGatewayDeveloperDeveloperIdAccountsMutationKey() {
  return ['stripe-gateway', '/stripe-gateway/developer/{developerId}/accounts', 'POST'] as const
}

export function getPostStripeGatewayDeveloperDeveloperIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['stripe-gateway']['developer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStripeGatewayDeveloperDeveloperIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stripe-gateway']
        .developer(params)
        .accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStripeGatewayDeveloperDeveloperIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['post']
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
  const mutationDefaults = getPostStripeGatewayDeveloperDeveloperIdAccountsMutationOptions<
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

export function getDeleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdMutationKey() {
  return [
    'stripe-gateway',
    '/stripe-gateway/developer/{developerId}/accounts/{stripeId}',
    'DELETE',
  ] as const
}

export function getDeleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stripe-gateway']
        .developer(params)
        .accounts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStripeGatewayDeveloperDeveloperIdAccountsStripeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['developer']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']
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
  const mutationDefaults =
    getDeleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdMutationOptions<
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

export function getStripeGatewayUserUserIdCardsQueryKey(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
) {
  return ['stripe-gateway', '/stripe-gateway/user/{userId}/cards', params] as const
}

export function getStripeGatewayUserUserIdCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  options?: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStripeGatewayUserUserIdCardsQueryKey>
  >({
    queryKey: getStripeGatewayUserUserIdCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stripe-gateway']
        .user(params)
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStripeGatewayUserUserIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStripeGatewayUserUserIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStripeGatewayUserUserIdCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStripeGatewayUserUserIdCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStripeGatewayUserUserIdCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStripeGatewayUserUserIdCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStripeGatewayUserUserIdCardsMutationKey() {
  return ['stripe-gateway', '/stripe-gateway/user/{userId}/cards', 'POST'] as const
}

export function getPostStripeGatewayUserUserIdCardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['stripe-gateway']['user']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStripeGatewayUserUserIdCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stripe-gateway'].user(params).cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStripeGatewayUserUserIdCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['post']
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
  const mutationDefaults = getPostStripeGatewayUserUserIdCardsMutationOptions<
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

export function getPostStripeGatewayUserUserIdCardsCardIdMutationKey() {
  return ['stripe-gateway', '/stripe-gateway/user/{userId}/cards/{cardId}', 'POST'] as const
}

export function getPostStripeGatewayUserUserIdCardsCardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStripeGatewayUserUserIdCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stripe-gateway']
        .user(params)
        .cards(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStripeGatewayUserUserIdCardsCardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['post']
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
  const mutationDefaults = getPostStripeGatewayUserUserIdCardsCardIdMutationOptions<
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

export function getDeleteStripeGatewayUserUserIdCardsCardIdMutationKey() {
  return ['stripe-gateway', '/stripe-gateway/user/{userId}/cards/{cardId}', 'DELETE'] as const
}

export function getDeleteStripeGatewayUserUserIdCardsCardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStripeGatewayUserUserIdCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stripe-gateway']
        .user(params)
        .cards(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStripeGatewayUserUserIdCardsCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['stripe-gateway']['user']>[0],
  params2: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>['delete']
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
  const mutationDefaults = getDeleteStripeGatewayUserUserIdCardsCardIdMutationOptions<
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

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.transactions>[0],
) {
  return ['transactions', '/transactions/{transactionId}', params] as const
}

export function getTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsTransactionIdQueryKey>
  >({
    queryKey: getTransactionsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTransactionsTransactionIdMutationKey() {
  return ['transactions', '/transactions/{transactionId}', 'POST'] as const
}

export function getPostTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transactions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.transactions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsTransactionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTransactionsTransactionIdMutationKey() {
  return ['transactions', '/transactions/{transactionId}', 'DELETE'] as const
}

export function getDeleteTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transactions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transactions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransactionsTransactionIdMutationOptions<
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

export function getUserAccountsQueryKey(options?: Parameters<typeof client.userAccounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userAccounts', '/userAccounts', keyArgs] as const
}

export function getUserAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.userAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountsQueryKey>
  >({
    queryKey: getUserAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.userAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountsUserAccountIdQueryKey(
  params: Parameters<typeof client.userAccounts>[0],
) {
  return ['userAccounts', '/userAccounts/{userAccountId}', params] as const
}

export function getUserAccountsUserAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: Parameters<ReturnType<typeof client.userAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountsUserAccountIdQueryKey>
  >({
    queryKey: getUserAccountsUserAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountsUserAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountsUserAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserAccountsUserAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserAccountsUserAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountsUserAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserAccountsUserAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserAccountsUserAccountIdMutationKey() {
  return ['userAccounts', '/userAccounts/{userAccountId}', 'POST'] as const
}

export function getPostUserAccountsUserAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userAccounts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.userAccounts>['post']>[0]
      options: Parameters<ReturnType<typeof client.userAccounts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserAccountsUserAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userAccounts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserAccountsUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userAccounts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.userAccounts>['post']>[0]
          options: Parameters<ReturnType<typeof client.userAccounts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserAccountsUserAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserAccountsUserAccountIdMutationKey() {
  return ['userAccounts', '/userAccounts/{userAccountId}', 'DELETE'] as const
}

export function getDeleteUserAccountsUserAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.userAccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.userAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserAccountsUserAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserAccountsUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userAccounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.userAccounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.userAccounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserAccountsUserAccountIdMutationOptions<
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

export function getPatchUserAccountsUserAccountIdMutationKey() {
  return ['userAccounts', '/userAccounts/{userAccountId}', 'PATCH'] as const
}

export function getPatchUserAccountsUserAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userAccounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.userAccounts>['patch']>[0]
      options: Parameters<ReturnType<typeof client.userAccounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserAccountsUserAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userAccounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserAccountsUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userAccounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userAccounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.userAccounts>['patch']>[0]
          options: Parameters<ReturnType<typeof client.userAccounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserAccountsUserAccountIdMutationOptions<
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

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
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

export function getPostUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'POST'] as const
}

export function getPostUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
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
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['patch']>[0]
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
          body?: Parameters<ReturnType<typeof client.users>['patch']>[0]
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
