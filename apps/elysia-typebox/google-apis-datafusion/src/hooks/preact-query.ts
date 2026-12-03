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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1NameQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{name}', params] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1NameLocationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/locations', params, keyArgs] as const
}

export function getV1beta1NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameLocationsQueryKey>
  >({
    queryKey: getV1beta1NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1NameOperationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/operations', params, keyArgs] as const
}

export function getV1beta1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameOperationsQueryKey>
  >({
    queryKey: getV1beta1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentDnsPeeringsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/dnsPeerings', params, keyArgs] as const
}

export function getV1beta1ParentDnsPeeringsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentDnsPeeringsQueryKey>
  >({
    queryKey: getV1beta1ParentDnsPeeringsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .dnsPeerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentDnsPeerings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentDnsPeeringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentDnsPeeringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentDnsPeerings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentDnsPeeringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentDnsPeeringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentDnsPeeringsMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/dnsPeerings', 'POST'] as const
}

export function getPostV1beta1ParentDnsPeeringsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentDnsPeeringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).dnsPeerings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentDnsPeerings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['dnsPeerings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentDnsPeeringsMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1ParentInstancesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/instances', params, keyArgs] as const
}

export function getV1beta1ParentInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentInstancesQueryKey>
  >({
    queryKey: getV1beta1ParentInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentInstancesMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/instances', 'POST'] as const
}

export function getPostV1beta1ParentInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['instances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentInstancesMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1ParentNamespacesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/namespaces', params, keyArgs] as const
}

export function getV1beta1ParentNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['namespaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentNamespacesQueryKey>
  >({
    queryKey: getV1beta1ParentNamespacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .namespaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentNamespacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentNamespacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentVersionsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/versions', params, keyArgs] as const
}

export function getV1beta1ParentVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentVersionsQueryKey>
  >({
    queryKey: getV1beta1ParentVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
