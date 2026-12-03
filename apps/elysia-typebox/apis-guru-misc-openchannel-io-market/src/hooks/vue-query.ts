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

export function getAppsQueryOptions(options?: Parameters<typeof client.apps.get>[0]) {
  return {
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.apps.post>[0]
            options: Parameters<typeof client.apps.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps.bySafeName>[0]>,
  options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/bySafeName/{safeName}', toValue(params), keyArgs] as const
}

export function getAppsBySafeNameSafeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.bySafeName>[0]>,
  options?: Parameters<ReturnType<typeof client.apps.bySafeName>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsBySafeNameSafeNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps
        .bySafeName(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps.bySafeName>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.bySafeName>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsBySafeNameSafeNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppsBySafeNameSafeNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps
          .bySafeName(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getAppsTextSearchQueryOptions(
  options: Parameters<typeof client.apps.textSearch.get>[0],
) {
  return {
    queryKey: getAppsTextSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.textSearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppsTextSearch<
  TData = Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.textSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.textSearch.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsTextSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.textSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsTextSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.textSearch.get({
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

export function getAppsVersionsQueryKey(options?: Parameters<typeof client.apps.versions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/versions', keyArgs] as const
}

export function getAppsVersionsQueryOptions(
  options?: Parameters<typeof client.apps.versions.get>[0],
) {
  return {
    queryKey: getAppsVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppsVersions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.versions.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.versions.get({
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

export function getAppsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}', toValue(params), keyArgs] as const
}

export function getAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdMutationKey() {
  return ['apps', '/apps/{appId}', 'DELETE'] as const
}

export function getDeleteAppsAppIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).live.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/versions/{version}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdVersionsVersionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdVersionsVersionQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .versions(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .versions(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .versions(toValue(params2))
        .status.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['custom-gateway']['payment']>[0]>) {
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
      const { data, error } = await client['custom-gateway']
        .payment(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-gateway']['payment']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['custom-gateway']['refund']>[0]>) {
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
      const { data, error } = await client['custom-gateway']
        .refund(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-gateway']['refund']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeveloperAccountsQueryOptions(
  options?: Parameters<typeof client.developerAccounts.get>[0],
) {
  return {
    queryKey: getDeveloperAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.developerAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.developerAccounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.developerAccounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeveloperAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developerAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeveloperAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.developerAccounts.get({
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

export function getDeveloperAccountsDeveloperAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
) {
  return ['developerAccounts', '/developerAccounts/{developerAccountId}', toValue(params)] as const
}

export function getDeveloperAccountsDeveloperAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.developerAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeveloperAccountsDeveloperAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .developerAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developerAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeveloperAccountsDeveloperAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeveloperAccountsDeveloperAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .developerAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>) {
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
      const { data, error } = await client.developerAccounts(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>) {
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
      const { data, error } = await client.developerAccounts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>) {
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
      const { data, error } = await client.developerAccounts(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developerAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDevelopersQueryOptions(options?: Parameters<typeof client.developers.get>[0]) {
  return {
    queryKey: getDevelopersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.developers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevelopers<
  TData = Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.developers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.developers.get>>, { error: null }>['data'],
          ReturnType<typeof getDevelopersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.developers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevelopersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.developers.get({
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

export function getDevelopersDeveloperIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
) {
  return ['developers', '/developers/{developerId}', toValue(params)] as const
}

export function getDevelopersDeveloperIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: Parameters<ReturnType<typeof client.developers>['get']>[0],
) {
  return {
    queryKey: computed(() => getDevelopersDeveloperIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .developers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDevelopersDeveloperId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.developers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevelopersDeveloperIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevelopersDeveloperIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .developers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>) {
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
      const { data, error } = await client.developers(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>) {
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
      const { data, error } = await client.developers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>) {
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
      const { data, error } = await client.developers(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.developers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{eventId}', toValue(params)] as const
}

export function getEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions(options?: Parameters<typeof client.files.get>[0]) {
  return {
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          ReturnType<typeof getFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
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

export function getFilesByIdOrUrlQueryOptions(
  options: Parameters<typeof client.files.byIdOrUrl.get>[0],
) {
  return {
    queryKey: getFilesByIdOrUrlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.byIdOrUrl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFilesByIdOrUrl<
  TData = Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.files.byIdOrUrl.get>>, { error: null }>['data'],
          ReturnType<typeof getFilesByIdOrUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.byIdOrUrl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesByIdOrUrlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.byIdOrUrl.get({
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

export function getFilesDownloadQueryKey(options: Parameters<typeof client.files.download.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/download', keyArgs] as const
}

export function getFilesDownloadQueryOptions(
  options: Parameters<typeof client.files.download.get>[0],
) {
  return {
    queryKey: getFilesDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFilesDownload<
  TData = Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.files.download.get>>, { error: null }>['data'],
          ReturnType<typeof getFilesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.files.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.download.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.url.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.files.url.post>[0]
            options: Parameters<typeof client.files.url.post>[1]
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

export function getMarketsThisQueryOptions(
  options?: Parameters<typeof client.markets.this.get>[0],
) {
  return {
    queryKey: getMarketsThisQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.markets.this.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketsThis<
  TData = Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.markets.this.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.markets.this.get>>, { error: null }>['data'],
          ReturnType<typeof getMarketsThisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.markets.this.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketsThisQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.markets.this.get({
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

export function getOwnershipQueryKey(options?: Parameters<typeof client.ownership.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ownership', '/ownership', keyArgs] as const
}

export function getOwnershipQueryOptions(options?: Parameters<typeof client.ownership.get>[0]) {
  return {
    queryKey: getOwnershipQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ownership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOwnership<
  TData = Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ownership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ownership.get>>, { error: null }>['data'],
          ReturnType<typeof getOwnershipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ownership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOwnershipQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ownership.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ownership.install.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.ownership.install.post>[0]
            options: Parameters<typeof client.ownership.install.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ownership.uninstall>[0]>) {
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
      const { data, error } = await client.ownership.uninstall(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ownership.uninstall>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOwnershipOwnershipIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>,
) {
  return ['ownership', '/ownership/{ownershipId}', toValue(params)] as const
}

export function getOwnershipOwnershipIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>,
  options?: Parameters<ReturnType<typeof client.ownership>['get']>[0],
) {
  return {
    queryKey: computed(() => getOwnershipOwnershipIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ownership(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnershipOwnershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ownership>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnershipOwnershipIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOwnershipOwnershipIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ownership(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>) {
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
      const { data, error } = await client.ownership(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnershipOwnershipId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ownership>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>) {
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
      const { data, error } = await client.ownership(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ownership>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>,
  options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permission', '/permission/apps/{appId}', toValue(params), keyArgs] as const
}

export function getPermissionAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>,
  options: Parameters<ReturnType<typeof client.permission.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getPermissionAppsAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.permission
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.permission.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPermissionAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPermissionAppsAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.permission
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>) {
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
      const { data, error } = await client.permission.apps(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>) {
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
      const { data, error } = await client.permission.apps(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.permission.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getReviewsQueryOptions(options?: Parameters<typeof client.reviews.get>[0]) {
  return {
    queryKey: getReviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviews<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reviews.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.reviews.post>[0]
            options: Parameters<typeof client.reviews.post>[1]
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

export function getReviewsReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
) {
  return ['reviews', '/reviews/{reviewId}', toValue(params)] as const
}

export function getReviewsReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
  options?: Parameters<ReturnType<typeof client.reviews>['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewsReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reviews(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewsReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewsReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewsReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reviews(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReviewsReviewIdMutationKey() {
  return ['reviews', '/reviews/{reviewId}', 'POST'] as const
}

export function getPostReviewsReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>) {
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
      const { data, error } = await client.reviews(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>) {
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
      const { data, error } = await client.reviews(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>) {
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
      const { data, error } = await client.reviews(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReviewsReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stats.increment>[0]>) {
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
      const { data, error } = await client.stats.increment(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.increment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.series>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'stats',
    '/stats/series/{period}/{fields}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStatsSeriesPeriodFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.series>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.series>>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsSeriesPeriodFieldsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats
        .series(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.series>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.series>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.series>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsSeriesPeriodFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStatsSeriesPeriodFieldsQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats
          .series(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsTotalQueryKey(options: Parameters<typeof client.stats.total.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/total', keyArgs] as const
}

export function getStatsTotalQueryOptions(options: Parameters<typeof client.stats.total.get>[0]) {
  return {
    queryKey: getStatsTotalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.total.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsTotal<
  TData = Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.total.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.total.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsTotalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsTotalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.total.get({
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

export function getStripeGatewayDeveloperDeveloperIdAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
) {
  return [
    'stripe-gateway',
    '/stripe-gateway/developer/{developerId}/accounts',
    toValue(params),
  ] as const
}

export function getStripeGatewayDeveloperDeveloperIdAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStripeGatewayDeveloperDeveloperIdAccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['stripe-gateway']
        .developer(toValue(params))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStripeGatewayDeveloperDeveloperIdAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStripeGatewayDeveloperDeveloperIdAccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['stripe-gateway']
          .developer(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>) {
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
        .developer(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>[0]
  >,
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
        .developer(toValue(params))
        .accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['developer']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['developer']>['accounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
) {
  return ['stripe-gateway', '/stripe-gateway/user/{userId}/cards', toValue(params)] as const
}

export function getStripeGatewayUserUserIdCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>[0],
) {
  return {
    queryKey: computed(() => getStripeGatewayUserUserIdCardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['stripe-gateway']
        .user(toValue(params))
        .cards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStripeGatewayUserUserIdCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStripeGatewayUserUserIdCardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['stripe-gateway']
          .user(toValue(params))
          .cards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>) {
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
      const { data, error } = await client['stripe-gateway']
        .user(toValue(params))
        .cards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0]
  >,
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
        .user(toValue(params))
        .cards(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0]
  >,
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
        .user(toValue(params))
        .cards(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['stripe-gateway']['user']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['stripe-gateway']['user']>['cards']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTransactionsQueryOptions(
  options?: Parameters<typeof client.transactions.get>[0],
) {
  return {
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactions.get({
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

export function getTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
) {
  return ['transactions', '/transactions/{transactionId}', toValue(params)] as const
}

export function getTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionsTransactionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTransactionsTransactionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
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
      const { data, error } = await client.transactions(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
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
      const { data, error } = await client.transactions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserAccountsQueryOptions(
  options?: Parameters<typeof client.userAccounts.get>[0],
) {
  return {
    queryKey: getUserAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.userAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.userAccounts.get>>, { error: null }>['data'],
          ReturnType<typeof getUserAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.userAccounts.get({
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

export function getUserAccountsUserAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
) {
  return ['userAccounts', '/userAccounts/{userAccountId}', toValue(params)] as const
}

export function getUserAccountsUserAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.userAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserAccountsUserAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountsUserAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserAccountsUserAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>) {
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
      const { data, error } = await client.userAccounts(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>) {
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
      const { data, error } = await client.userAccounts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>) {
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
      const { data, error } = await client.userAccounts(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.userAccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'POST'] as const
}

export function getPostUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
