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

export function getApiKey() {
  return ['api'] as const
}

export function getClusterKey() {
  return ['cluster'] as const
}

export function getNamespacesKey() {
  return ['namespaces'] as const
}

export function getSystemInfoKey() {
  return ['system-info'] as const
}

export function getApiV1ClusterInfoQueryKey() {
  return ['api', '/api/v1/cluster-info'] as const
}

export function getApiV1ClusterInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClusterInfoQueryKey>
  >({
    queryKey: getApiV1ClusterInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cluster-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ClusterInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClusterInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ClusterInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ClusterInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClusterInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ClusterInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1NamespacesQueryKey(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces', keyArgs] as const
}

export function getApiV1NamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesQueryKey>
  >({
    queryKey: getApiV1NamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Namespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1NamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Namespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1NamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1NamespacesMutationKey() {
  return ['api', '/api/v1/namespaces', 'POST'] as const
}

export function getPostApiV1NamespacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.namespaces.post>[0]
      options?: Parameters<typeof client.api.v1.namespaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.namespaces.post>[0]
          options?: Parameters<typeof client.api.v1.namespaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NamespacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceActivitiesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated']['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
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

export function getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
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

export function getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .outcome.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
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
    getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivityCompleteMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivityCompleteMutationOptions<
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

export function getApiV1NamespacesNamespaceActivityCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceActivityCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivityCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivityCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceActivityCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceActivityCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceActivityFailMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-fail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivityFailMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivityHeartbeatMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-heartbeat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivityHeartbeatMutationOptions<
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

export function getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationOptions<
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

export function getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceArchivedWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['archived-workflows'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceBatchOperationsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceBatchOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceBatchOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceBatchOperationsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationOptions<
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

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['batch-operations']
              >['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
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

export function getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['current-deployment'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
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
    getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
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

export function getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['current-deployment'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
    >
  >({
    queryKey: getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
          >['reachability']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
    >
  >({
    queryKey:
      getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments(params2)(params3)
        .reachability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceNexusOperationCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceNexusOperationCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operation-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceNexusOperationsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationOptions<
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

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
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
    getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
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

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .poll.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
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
    getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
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

export function getApiV1NamespacesNamespaceScheduleCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceScheduleCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceScheduleCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceScheduleCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['schedule-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceScheduleCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceScheduleCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceSchedulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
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

export function getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['schedules']
          >['matching-times']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        ['matching-times'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['schedules']
              >['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['schedules']
              >['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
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

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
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

export function getApiV1NamespacesNamespaceSearchAttributesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/search-attributes', params] as const
}

export function getApiV1NamespacesNamespaceSearchAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSearchAttributesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSearchAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['search-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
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
    getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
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

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['worker-build-id-compatibility']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
    >
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-build-id-compatibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-versioning-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['worker-versioning-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-versioning-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceUpdateMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/update', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NamespacesNamespaceUpdateMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
    >
  >({
    queryKey:
      getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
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
    getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['validate-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['validate-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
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
    getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-current-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-manager'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-manager']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-ramping-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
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
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-task-reachability'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkersQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkersQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.describe(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers['fetch-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkflowCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkflowRulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceWorkflowRulesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowRulesMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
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

export function getApiV1NamespacesNamespaceWorkflowsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['history-reverse']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['history-reverse'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .query(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['trigger-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['trigger-rule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['signal-with-start'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['workflows']
                >['signal-with-start']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .signal(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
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

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .update(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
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
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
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

export function getApiV1NexusEndpointsQueryKey(
  options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nexus/endpoints', keyArgs] as const
}

export function getApiV1NexusEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NexusEndpointsQueryKey>
  >({
    queryKey: getApiV1NexusEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nexus.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1NexusEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1NexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1NexusEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1NexusEndpointsMutationKey() {
  return ['api', '/api/v1/nexus/endpoints', 'POST'] as const
}

export function getPostApiV1NexusEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NexusEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
          options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NexusEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NexusEndpointsIdQueryKey(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
) {
  return ['api', '/api/v1/nexus/endpoints/{id}', params] as const
}

export function getApiV1NexusEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NexusEndpointsIdQueryKey>
  >({
    queryKey: getApiV1NexusEndpointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nexus
        .endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NexusEndpointsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NexusEndpointsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1NexusEndpointsIdMutationKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}', 'DELETE'] as const
}

export function getDeleteApiV1NexusEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NexusEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1NexusEndpointsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1NexusEndpointsIdUpdateMutationKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}/update', 'POST'] as const
}

export function getPostApiV1NexusEndpointsIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NexusEndpointsIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']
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
  const mutationDefaults = getPostApiV1NexusEndpointsIdUpdateMutationOptions<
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

export function getApiV1SystemInfoQueryKey() {
  return ['api', '/api/v1/system-info'] as const
}

export function getApiV1SystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemInfoQueryKey>
  >({
    queryKey: getApiV1SystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['system-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClusterQueryKey() {
  return ['cluster', '/cluster'] as const
}

export function getClusterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClusterQueryKey>
  >({
    queryKey: getClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCluster<
  TData = Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCluster<
  TData = Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClusterNamespacesQueryKey(
  options?: Parameters<typeof client.cluster.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces', keyArgs] as const
}

export function getClusterNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesQueryKey>
  >({
    queryKey: getClusterNamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClusterNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClusterNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClusterNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClusterNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClusterNamespacesMutationKey() {
  return ['cluster', '/cluster/namespaces', 'POST'] as const
}

export function getPostClusterNamespacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.namespaces.post>[0]
      options?: Parameters<typeof client.cluster.namespaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.namespaces.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.namespaces.post>[0]
          options?: Parameters<typeof client.cluster.namespaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterNamespacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClusterNamespacesNamespaceQueryKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces/{namespace}', params, keyArgs] as const
}

export function getClusterNamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesNamespaceQueryKey>
  >({
    queryKey: getClusterNamespacesNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster
        .namespaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClusterNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClusterNamespacesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClusterNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClusterNamespacesNamespaceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClusterNamespacesNamespaceSearchAttributesQueryKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
) {
  return ['cluster', '/cluster/namespaces/{namespace}/search-attributes', params] as const
}

export function getClusterNamespacesNamespaceSearchAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesNamespaceSearchAttributesQueryKey>
  >({
    queryKey: getClusterNamespacesNamespaceSearchAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster
        .namespaces(params)
        ['search-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClusterNamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClusterNamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClusterNamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClusterNamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClusterNamespacesNamespaceUpdateMutationKey() {
  return ['cluster', '/cluster/namespaces/{namespace}/update', 'POST'] as const
}

export function getPostClusterNamespacesNamespaceUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNamespacesNamespaceUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.namespaces(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterNamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterNamespacesNamespaceUpdateMutationOptions<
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

export function getClusterNexusEndpointsQueryKey(
  options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/nexus/endpoints', keyArgs] as const
}

export function getClusterNexusEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNexusEndpointsQueryKey>
  >({
    queryKey: getClusterNexusEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.nexus.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClusterNexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClusterNexusEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClusterNexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClusterNexusEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClusterNexusEndpointsMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints', 'POST'] as const
}

export function getPostClusterNexusEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNexusEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus.endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterNexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
          options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterNexusEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClusterNexusEndpointsIdQueryKey(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
) {
  return ['cluster', '/cluster/nexus/endpoints/{id}', params] as const
}

export function getClusterNexusEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNexusEndpointsIdQueryKey>
  >({
    queryKey: getClusterNexusEndpointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.nexus
        .endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClusterNexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClusterNexusEndpointsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClusterNexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClusterNexusEndpointsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteClusterNexusEndpointsIdMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}', 'DELETE'] as const
}

export function getDeleteClusterNexusEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClusterNexusEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus.endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClusterNexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClusterNexusEndpointsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostClusterNexusEndpointsIdUpdateMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}/update', 'POST'] as const
}

export function getPostClusterNexusEndpointsIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNexusEndpointsIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus
        .endpoints(params)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterNexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']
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
  const mutationDefaults = getPostClusterNexusEndpointsIdUpdateMutationOptions<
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

export function getNamespacesNamespaceActivitiesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function getNamespacesNamespaceActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesDeprecatedResetMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated']['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.namespaces
              >['activities-deprecated']['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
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
    getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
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

export function getNamespacesNamespaceActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesActivityIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceActivitiesActivityIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdCancelMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdFailMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdFailMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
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

export function getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .outcome.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceActivitiesActivityIdPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdResetMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdResetMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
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
    getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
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

export function getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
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
    getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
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

export function getPostNamespacesNamespaceActivityCompleteMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNamespacesNamespaceActivityCompleteMutationOptions<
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

export function getNamespacesNamespaceActivityCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function getNamespacesNamespaceActivityCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivityCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivityCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceActivityCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceActivityCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceActivityFailMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityFailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params)['activity-fail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNamespacesNamespaceActivityFailMutationOptions<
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

export function getPostNamespacesNamespaceActivityHeartbeatMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-heartbeat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activity-heartbeat']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivityHeartbeatMutationOptions<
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

export function getPostNamespacesNamespaceActivityResolveAsCanceledMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceActivityResolveAsCanceledMutationOptions<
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

export function getNamespacesNamespaceArchivedWorkflowsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function getNamespacesNamespaceArchivedWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceArchivedWorkflowsQueryKey>
  >({
    queryKey: getNamespacesNamespaceArchivedWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['archived-workflows'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceBatchOperationsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function getNamespacesNamespaceBatchOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceBatchOperationsQueryKey>
  >({
    queryKey: getNamespacesNamespaceBatchOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceBatchOperationsJobIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceBatchOperationsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceBatchOperationsJobIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceBatchOperationsJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceBatchOperationsJobIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function getPostNamespacesNamespaceBatchOperationsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceBatchOperationsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceBatchOperationsJobIdMutationOptions<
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

export function getPostNamespacesNamespaceBatchOperationsJobIdStopMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function getPostNamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceBatchOperationsJobIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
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

export function getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['current-deployment'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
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
    getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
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

export function getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['current-deployment'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function getNamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getNamespacesNamespaceDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
    >
  >({
    queryKey: getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['deployments']>
          >['reachability']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
    >
  >({
    queryKey:
      getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments(params2)(params3)
        .reachability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceNexusOperationCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function getNamespacesNamespaceNexusOperationCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operation-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceNexusOperationsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function getNamespacesNamespaceNexusOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceNexusOperationsOperationIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceNexusOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsOperationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceNexusOperationsOperationIdMutationOptions<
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

export function getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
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
    getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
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

export function getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .poll.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['nexus-operations']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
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
    getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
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

export function getNamespacesNamespaceScheduleCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function getNamespacesNamespaceScheduleCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceScheduleCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceScheduleCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['schedule-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceScheduleCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceScheduleCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceSchedulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function getNamespacesNamespaceSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function getNamespacesNamespaceSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesScheduleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).schedules(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdMutationOptions<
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

export function getDeleteNamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteNamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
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
  const mutationDefaults = getDeleteNamespacesNamespaceSchedulesScheduleIdMutationOptions<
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

export function getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        ['matching-times'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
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

export function getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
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

export function getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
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

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['task-queues']
          >['worker-build-id-compatibility']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-build-id-compatibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-versioning-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['task-queues']
          >['worker-versioning-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-versioning-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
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
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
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

export function getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
    >
  >({
    queryKey:
      getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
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
    getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['validate-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['validate-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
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

export function getNamespacesNamespaceWorkerDeploymentsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkerDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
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

export function getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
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
    getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-current-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-manager'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-manager']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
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

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-ramping-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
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
    getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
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

export function getNamespacesNamespaceWorkerTaskReachabilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkerTaskReachabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerTaskReachabilityQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerTaskReachabilityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-task-reachability'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkersQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkersQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers.describe(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceWorkersFetchConfigMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersFetchConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersFetchConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers['fetch-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkersFetchConfigMutationOptions<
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

export function getPostNamespacesNamespaceWorkersHeartbeatMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).workers.heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkersHeartbeatMutationOptions<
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

export function getPostNamespacesNamespaceWorkersUpdateConfigMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['workers']['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['workers']['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['update-config']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkersUpdateConfigMutationOptions<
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

export function getNamespacesNamespaceWorkflowCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkflowRulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowRulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceWorkflowRulesMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params)['workflow-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNamespacesNamespaceWorkflowRulesMutationOptions<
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

export function getNamespacesNamespaceWorkflowRulesRuleIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function getNamespacesNamespaceWorkflowRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowRulesRuleIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowRulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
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
  const mutationDefaults = getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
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

export function getNamespacesNamespaceWorkflowsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['history-reverse'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .query(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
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
    getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['trigger-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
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
    getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).workflows(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['signal-with-start'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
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
  const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .signal(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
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

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .update(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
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
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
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

export function getSystemInfoQueryKey() {
  return ['system-info', '/system-info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['system-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
