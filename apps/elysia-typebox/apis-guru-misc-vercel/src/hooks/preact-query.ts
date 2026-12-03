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

export function getEdgeConfigKey() {
  return ['edge-config'] as const
}

export function getRegistrationKey() {
  return ['registration'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV10Key() {
  return ['v10'] as const
}

export function getV11Key() {
  return ['v11'] as const
}

export function getV12Key() {
  return ['v12'] as const
}

export function getV13Key() {
  return ['v13'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getV5Key() {
  return ['v5'] as const
}

export function getV6Key() {
  return ['v6'] as const
}

export function getV7Key() {
  return ['v7'] as const
}

export function getV8Key() {
  return ['v8'] as const
}

export function getV9Key() {
  return ['v9'] as const
}

export function getEdgeConfigQueryKey(
  options?: Parameters<(typeof client)['edge-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config', keyArgs] as const
}

export function getEdgeConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['edge-config']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigQueryKey>
  >({
    queryKey: getEdgeConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['edge-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEdgeConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEdgeConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['edge-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEdgeConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEdgeConfigMutationKey() {
  return ['edge-config', '/edge-config', 'POST'] as const
}

export function getPostEdgeConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['edge-config']['post']>[0]
      options?: Parameters<(typeof client)['edge-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdgeConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['edge-config']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['edge-config']['post']>[0]
          options?: Parameters<(typeof client)['edge-config']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdQueryKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}', params, keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigEdgeConfigIdQueryKey>
  >({
    queryKey: getEdgeConfigEdgeConfigIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfigEdgeConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEdgeConfigEdgeConfigIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEdgeConfigEdgeConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEdgeConfigEdgeConfigIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEdgeConfigEdgeConfigIdMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'PUT'] as const
}

export function getPutEdgeConfigEdgeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['edge-config']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeConfigEdgeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEdgeConfigEdgeConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEdgeConfigEdgeConfigIdMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'DELETE'] as const
}

export function getDeleteEdgeConfigEdgeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['edge-config']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeConfigEdgeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeConfigEdgeConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/item/{edgeConfigItemKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey>
  >({
    queryKey: getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'](params)
        .item(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfigEdgeConfigIdItemEdgeConfigItemKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEdgeConfigEdgeConfigIdItemEdgeConfigItemKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdItemsQueryKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/items', params, keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigEdgeConfigIdItemsQueryKey>
  >({
    queryKey: getEdgeConfigEdgeConfigIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'](params).items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfigEdgeConfigIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEdgeConfigEdgeConfigIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEdgeConfigEdgeConfigIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEdgeConfigEdgeConfigIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchEdgeConfigEdgeConfigIdItemsMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/items', 'PATCH'] as const
}

export function getPatchEdgeConfigEdgeConfigIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['edge-config']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEdgeConfigEdgeConfigIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](params).items.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEdgeConfigEdgeConfigIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEdgeConfigEdgeConfigIdItemsMutationOptions<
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

export function getPostEdgeConfigEdgeConfigIdTokenMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/token', 'POST'] as const
}

export function getPostEdgeConfigEdgeConfigIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['edge-config']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeConfigEdgeConfigIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdgeConfigEdgeConfigIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeConfigEdgeConfigIdTokenMutationOptions<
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

export function getEdgeConfigEdgeConfigIdTokenTokenQueryKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/token/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEdgeConfigEdgeConfigIdTokenTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigEdgeConfigIdTokenTokenQueryKey>
  >({
    queryKey: getEdgeConfigEdgeConfigIdTokenTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'](params)
        .token(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfigEdgeConfigIdTokenToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdTokenTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEdgeConfigEdgeConfigIdTokenTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEdgeConfigEdgeConfigIdTokenToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdTokenTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEdgeConfigEdgeConfigIdTokenTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdTokensQueryKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', params, keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeConfigEdgeConfigIdTokensQueryKey>
  >({
    queryKey: getEdgeConfigEdgeConfigIdTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['edge-config'](params).tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEdgeConfigEdgeConfigIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEdgeConfigEdgeConfigIdTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEdgeConfigEdgeConfigIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgeConfigEdgeConfigIdTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEdgeConfigEdgeConfigIdTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEdgeConfigEdgeConfigIdTokensMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', 'DELETE'] as const
}

export function getDeleteEdgeConfigEdgeConfigIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['edge-config']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeConfigEdgeConfigIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](params).tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeConfigEdgeConfigIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeConfigEdgeConfigIdTokensMutationOptions<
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

export function getPostRegistrationMutationKey() {
  return ['registration', '/registration', 'POST'] as const
}

export function getPostRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registration.post>[0]
      options?: Parameters<typeof client.registration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.registration.post>[0]
          options?: Parameters<typeof client.registration.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrationVerifyQueryKey(
  options: Parameters<typeof client.registration.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration/verify', keyArgs] as const
}

export function getRegistrationVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.registration.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(options: Parameters<typeof client.registration.verify.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registration.verify.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationVerifyQueryKey>
  >({
    queryKey: getRegistrationVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registration.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrationVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.registration.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.registration.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registration.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRegistrationVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegistrationVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.registration.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.registration.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registration.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRegistrationVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DeploymentsDeploymentIdChecksQueryKey(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/deployments/{deploymentId}/checks', params, keyArgs] as const
}

export function getV1DeploymentsDeploymentIdChecksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DeploymentsDeploymentIdChecksQueryKey>
  >({
    queryKey: getV1DeploymentsDeploymentIdChecksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .deployments(params)
        .checks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DeploymentsDeploymentIdChecks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeploymentsDeploymentIdChecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DeploymentsDeploymentIdChecksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DeploymentsDeploymentIdChecks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeploymentsDeploymentIdChecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DeploymentsDeploymentIdChecksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DeploymentsDeploymentIdChecksMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks', 'POST'] as const
}

export function getPostV1DeploymentsDeploymentIdChecksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeploymentsDeploymentIdChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.deployments(params).checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeploymentsDeploymentIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeploymentsDeploymentIdChecksMutationOptions<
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

export function getV1DeploymentsDeploymentIdChecksCheckIdQueryKey(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/deployments/{deploymentId}/checks/{checkId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1DeploymentsDeploymentIdChecksCheckIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DeploymentsDeploymentIdChecksCheckIdQueryKey>
  >({
    queryKey: getV1DeploymentsDeploymentIdChecksCheckIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .deployments(params)
        .checks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DeploymentsDeploymentIdChecksCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeploymentsDeploymentIdChecksCheckIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DeploymentsDeploymentIdChecksCheckIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DeploymentsDeploymentIdChecksCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DeploymentsDeploymentIdChecksCheckIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DeploymentsDeploymentIdChecksCheckIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}', 'PATCH'] as const
}

export function getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .deployments(params)
        .checks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DeploymentsDeploymentIdChecksCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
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
  const mutationDefaults = getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationOptions<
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

export function getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}/rerequest', 'POST'] as const
}

export function getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .deployments(params)
        .checks(params2)
        .rerequest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeploymentsDeploymentIdChecksCheckIdRerequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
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
  const mutationDefaults = getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationOptions<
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

export function getPatchV1DomainsRecordsRecordIdMutationKey() {
  return ['v1', '/v1/domains/records/{recordId}', 'PATCH'] as const
}

export function getPatchV1DomainsRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains.records>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DomainsRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.records(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DomainsRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains.records>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DomainsRecordsRecordIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1IntegrationsConfigurationIdQueryKey(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configuration/{id}', params, keyArgs] as const
}

export function getV1IntegrationsConfigurationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationsConfigurationIdQueryKey>
  >({
    queryKey: getV1IntegrationsConfigurationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.integrations
        .configuration(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IntegrationsConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IntegrationsConfigurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IntegrationsConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IntegrationsConfigurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1IntegrationsConfigurationIdMutationKey() {
  return ['v1', '/v1/integrations/configuration/{id}', 'DELETE'] as const
}

export function getDeleteV1IntegrationsConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.integrations.configuration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IntegrationsConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations
        .configuration(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IntegrationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1IntegrationsConfigurationIdMutationOptions<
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

export function getV1IntegrationsConfigurationsQueryKey(
  options: Parameters<typeof client.v1.integrations.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configurations', keyArgs] as const
}

export function getV1IntegrationsConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.integrations.configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationsConfigurationsQueryKey>
  >({
    queryKey: getV1IntegrationsConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.integrations.configurations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1IntegrationsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.integrations.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1IntegrationsConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IntegrationsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.integrations.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1IntegrationsConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IntegrationsGitNamespacesQueryKey(
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/git-namespaces', keyArgs] as const
}

export function getV1IntegrationsGitNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationsGitNamespacesQueryKey>
  >({
    queryKey: getV1IntegrationsGitNamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.integrations['git-namespaces'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1IntegrationsGitNamespaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsGitNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IntegrationsGitNamespacesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IntegrationsGitNamespaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsGitNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IntegrationsGitNamespacesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1IntegrationsLogDrainsIdMutationKey() {
  return ['v1', '/v1/integrations/log-drains/{id}', 'DELETE'] as const
}

export function getDeleteV1IntegrationsLogDrainsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.integrations)['log-drains']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IntegrationsLogDrainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations['log-drains'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IntegrationsLogDrainsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.integrations)['log-drains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']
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
  const mutationDefaults = getDeleteV1IntegrationsLogDrainsIdMutationOptions<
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

export function getV1IntegrationsSearchRepoQueryKey(
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/search-repo', keyArgs] as const
}

export function getV1IntegrationsSearchRepoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationsSearchRepoQueryKey>
  >({
    queryKey: getV1IntegrationsSearchRepoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.integrations['search-repo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1IntegrationsSearchRepo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsSearchRepoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1IntegrationsSearchRepoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1IntegrationsSearchRepo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationsSearchRepoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1IntegrationsSearchRepoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LogDrainsQueryKey(
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains', keyArgs] as const
}

export function getV1LogDrainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LogDrainsQueryKey>
  >({
    queryKey: getV1LogDrainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['log-drains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1LogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogDrainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LogDrainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogDrainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LogDrainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1LogDrainsMutationKey() {
  return ['v1', '/v1/log-drains', 'POST'] as const
}

export function getPostV1LogDrainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LogDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['log-drains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LogDrains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
          options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LogDrainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LogDrainsIdQueryKey(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains/{id}', params, keyArgs] as const
}

export function getV1LogDrainsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LogDrainsIdQueryKey>
  >({
    queryKey: getV1LogDrainsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['log-drains'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1LogDrainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogDrainsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LogDrainsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LogDrainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LogDrainsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LogDrainsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1LogDrainsIdMutationKey() {
  return ['v1', '/v1/log-drains/{id}', 'DELETE'] as const
}

export function getDeleteV1LogDrainsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['log-drains']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LogDrainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['log-drains'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LogDrainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1LogDrainsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsIdOrNameEnvIdQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{idOrName}/env/{id}', params, params2, keyArgs] as const
}

export function getV1ProjectsIdOrNameEnvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsIdOrNameEnvIdQueryKey>
  >({
    queryKey: getV1ProjectsIdOrNameEnvIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .env(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProjectsIdOrNameEnvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsIdOrNameEnvIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProjectsIdOrNameEnvIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProjectsIdOrNameEnvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsIdOrNameEnvIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProjectsIdOrNameEnvIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1TeamsMutationKey() {
  return ['v1', '/v1/teams', 'POST'] as const
}

export function getPostV1TeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.teams.post>[0]
      options?: Parameters<typeof client.v1.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.teams.post>[0]
          options?: Parameters<typeof client.v1.teams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TeamsTeamIdMutationKey() {
  return ['v1', '/v1/teams/{teamId}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TeamsTeamIdInvitesInviteIdMutationKey() {
  return ['v1', '/v1/teams/{teamId}/invites/{inviteId}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdInvitesInviteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['invites']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdInvitesInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).invites(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamIdInvitesInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['invites']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']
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
  const mutationDefaults = getDeleteV1TeamsTeamIdInvitesInviteIdMutationOptions<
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

export function getPostV1TeamsTeamIdMembersMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members', 'POST'] as const
}

export function getPostV1TeamsTeamIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsTeamIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsTeamIdMembersTeamsJoinMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/teams/join', 'POST'] as const
}

export function getPostV1TeamsTeamIdMembersTeamsJoinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdMembersTeamsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).members.teams.join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdMembersTeamsJoin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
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
  const mutationDefaults = getPostV1TeamsTeamIdMembersTeamsJoinMutationOptions<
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

export function getDeleteV1TeamsTeamIdMembersUidMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdMembersUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdMembersUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']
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
  const mutationDefaults = getDeleteV1TeamsTeamIdMembersUidMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1TeamsTeamIdMembersUidMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'PATCH'] as const
}

export function getPatchV1TeamsTeamIdMembersUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TeamsTeamIdMembersUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']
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
  const mutationDefaults = getPatchV1TeamsTeamIdMembersUidMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsTeamIdRequestMutationKey() {
  return ['v1', '/v1/teams/{teamId}/request', 'POST'] as const
}

export function getPostV1TeamsTeamIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsTeamIdRequestMutationOptions<TError, TOnMutateResult>(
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

export function getV1TeamsTeamIdRequestUserIdQueryKey(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
) {
  return ['v1', '/v1/teams/{teamId}/request/{userId}', params, params2] as const
}

export function getV1TeamsTeamIdRequestUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdRequestUserIdQueryKey>
  >({
    queryKey: getV1TeamsTeamIdRequestUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .request(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamIdRequestUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdRequestUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TeamsTeamIdRequestUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamIdRequestUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdRequestUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TeamsTeamIdRequestUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1UserMutationKey() {
  return ['v1', '/v1/user', 'DELETE'] as const
}

export function getDeleteV1UserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.user.delete>[0]
      options?: Parameters<typeof client.v1.user.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.user.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.user.delete>[0]
          options?: Parameters<typeof client.v1.user.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1UserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksQueryKey(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function getV1WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksQueryKey>
  >({
    queryKey: getV1WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.webhooks.post>[0]
          options?: Parameters<typeof client.v1.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksIdQueryKey(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks/{id}', params, keyArgs] as const
}

export function getV1WebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdQueryKey>
  >({
    queryKey: getV1WebhooksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV10ProjectsIdOrNameEnvMutationKey() {
  return ['v10', '/v10/projects/{idOrName}/env', 'POST'] as const
}

export function getPostV10ProjectsIdOrNameEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v10.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV10ProjectsIdOrNameEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v10.projects(params).env.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV10ProjectsIdOrNameEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v10.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV10ProjectsIdOrNameEnvMutationOptions<TError, TOnMutateResult>(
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

export function getV11DeploymentsDeploymentIdBuildsQueryKey(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v11', '/v11/deployments/{deploymentId}/builds', params, keyArgs] as const
}

export function getV11DeploymentsDeploymentIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV11DeploymentsDeploymentIdBuildsQueryKey>
  >({
    queryKey: getV11DeploymentsDeploymentIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v11
        .deployments(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV11DeploymentsDeploymentIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV11DeploymentsDeploymentIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV11DeploymentsDeploymentIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV11DeploymentsDeploymentIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV11DeploymentsDeploymentIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV11DeploymentsDeploymentIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV12DeploymentsIdCancelMutationKey() {
  return ['v12', '/v12/deployments/{id}/cancel', 'PATCH'] as const
}

export function getPatchV12DeploymentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v12.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV12DeploymentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v12.deployments(params).cancel.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV12DeploymentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v12.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV12DeploymentsIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV13DeploymentsMutationKey() {
  return ['v13', '/v13/deployments', 'POST'] as const
}

export function getPostV13DeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v13.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v13.deployments.post>[0]
      options?: Parameters<typeof client.v13.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV13DeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v13.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV13Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v13.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v13.deployments.post>[0]
          options?: Parameters<typeof client.v13.deployments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV13DeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV13DeploymentsIdOrUrlQueryKey(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v13', '/v13/deployments/{idOrUrl}', params, keyArgs] as const
}

export function getV13DeploymentsIdOrUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV13DeploymentsIdOrUrlQueryKey>
  >({
    queryKey: getV13DeploymentsIdOrUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v13
        .deployments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV13DeploymentsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV13DeploymentsIdOrUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV13DeploymentsIdOrUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV13DeploymentsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV13DeploymentsIdOrUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV13DeploymentsIdOrUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV13DeploymentsIdMutationKey() {
  return ['v13', '/v13/deployments/{id}', 'DELETE'] as const
}

export function getDeleteV13DeploymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v13.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV13DeploymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v13.deployments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV13DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV13DeploymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2AliasesAliasIdMutationKey() {
  return ['v2', '/v2/aliases/{aliasId}', 'DELETE'] as const
}

export function getDeleteV2AliasesAliasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.aliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.aliases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AliasesAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.aliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2AliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DeploymentsIdOrUrlEventsQueryKey(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{idOrUrl}/events', params, keyArgs] as const
}

export function getV2DeploymentsIdOrUrlEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DeploymentsIdOrUrlEventsQueryKey>
  >({
    queryKey: getV2DeploymentsIdOrUrlEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .deployments(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DeploymentsIdOrUrlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DeploymentsIdOrUrlEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DeploymentsIdOrUrlEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DeploymentsIdOrUrlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DeploymentsIdOrUrlEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DeploymentsIdOrUrlEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DeploymentsIdAliasesQueryKey(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{id}/aliases', params, keyArgs] as const
}

export function getV2DeploymentsIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DeploymentsIdAliasesQueryKey>
  >({
    queryKey: getV2DeploymentsIdAliasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .deployments(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DeploymentsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DeploymentsIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DeploymentsIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DeploymentsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DeploymentsIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DeploymentsIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DeploymentsIdAliasesMutationKey() {
  return ['v2', '/v2/deployments/{id}/aliases', 'POST'] as const
}

export function getPostV2DeploymentsIdAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DeploymentsIdAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.deployments(params).aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DeploymentsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DeploymentsIdAliasesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2DomainsDomainRecordsMutationKey() {
  return ['v2', '/v2/domains/{domain}/records', 'POST'] as const
}

export function getPostV2DomainsDomainRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DomainsDomainRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domains(params).records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DomainsDomainRecordsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2DomainsDomainRecordsRecordIdMutationKey() {
  return ['v2', '/v2/domains/{domain}/records/{recordId}', 'DELETE'] as const
}

export function getDeleteV2DomainsDomainRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domains>[0],
  params2: Parameters<ReturnType<typeof client.v2.domains>['records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DomainsDomainRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domains(params).records(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DomainsDomainRecordsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domains>[0],
  params2: Parameters<ReturnType<typeof client.v2.domains>['records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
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
  const mutationDefaults = getDeleteV2DomainsDomainRecordsRecordIdMutationOptions<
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

export function getPostV2FilesMutationKey() {
  return ['v2', '/v2/files', 'POST'] as const
}

export function getPostV2FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.files.post>[0]
      options?: Parameters<typeof client.v2.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.files.post>[0]
          options?: Parameters<typeof client.v2.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2IntegrationsLogDrainsQueryKey(
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/integrations/log-drains', keyArgs] as const
}

export function getV2IntegrationsLogDrainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2IntegrationsLogDrainsQueryKey>
  >({
    queryKey: getV2IntegrationsLogDrainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.integrations['log-drains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2IntegrationsLogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2IntegrationsLogDrainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2IntegrationsLogDrainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2IntegrationsLogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2IntegrationsLogDrainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2IntegrationsLogDrainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2IntegrationsLogDrainsMutationKey() {
  return ['v2', '/v2/integrations/log-drains', 'POST'] as const
}

export function getPostV2IntegrationsLogDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2IntegrationsLogDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.integrations['log-drains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2IntegrationsLogDrains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
          options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2IntegrationsLogDrainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2SecretsIdOrNameMutationKey() {
  return ['v2', '/v2/secrets/{idOrName}', 'DELETE'] as const
}

export function getDeleteV2SecretsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SecretsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SecretsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SecretsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SecretsNameMutationKey() {
  return ['v2', '/v2/secrets/{name}', 'POST'] as const
}

export function getPostV2SecretsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SecretsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2SecretsNameMutationKey() {
  return ['v2', '/v2/secrets/{name}', 'PATCH'] as const
}

export function getPatchV2SecretsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2SecretsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TeamsQueryKey(options?: Parameters<typeof client.v2.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams', keyArgs] as const
}

export function getV2TeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamsQueryKey>
  >({
    queryKey: getV2TeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Teams<
  TData = Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Teams<
  TData = Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2TeamsTeamIdQueryKey(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}', params, keyArgs] as const
}

export function getV2TeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamsTeamIdQueryKey>
  >({
    queryKey: getV2TeamsTeamIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV2TeamsTeamIdMutationKey() {
  return ['v2', '/v2/teams/{teamId}', 'PATCH'] as const
}

export function getPatchV2TeamsTeamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2TeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.teams(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2TeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2TeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TeamsTeamIdMembersQueryKey(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}/members', params, keyArgs] as const
}

export function getV2TeamsTeamIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamsTeamIdMembersQueryKey>
  >({
    queryKey: getV2TeamsTeamIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .teams(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamsTeamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TeamsTeamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TeamsTeamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TeamsTeamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserQueryKey() {
  return ['v2', '/v2/user'] as const
}

export function getV2UserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserQueryKey>
  >({
    queryKey: getV2UserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2User<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2User<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3EventsQueryKey(options?: Parameters<typeof client.v3.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/events', keyArgs] as const
}

export function getV3EventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3EventsQueryKey>
  >({
    queryKey: getV3EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Events<
  TData = Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Events<
  TData = Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SecretsQueryKey(options?: Parameters<typeof client.v3.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets', keyArgs] as const
}

export function getV3SecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3SecretsQueryKey>
  >({
    queryKey: getV3SecretsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Secrets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Secrets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SecretsIdOrNameQueryKey(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets/{idOrName}', params, keyArgs] as const
}

export function getV3SecretsIdOrNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SecretsIdOrNameQueryKey>
  >({
    queryKey: getV3SecretsIdOrNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .secrets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3SecretsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SecretsIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SecretsIdOrNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3SecretsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SecretsIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SecretsIdOrNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3UserTokensMutationKey() {
  return ['v3', '/v3/user/tokens', 'POST'] as const
}

export function getPostV3UserTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.user.tokens.post>[0]
      options?: Parameters<typeof client.v3.user.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3UserTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.user.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3UserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.user.tokens.post>[0]
          options?: Parameters<typeof client.v3.user.tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3UserTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3UserTokensTokenIdMutationKey() {
  return ['v3', '/v3/user/tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteV3UserTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.user.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3UserTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.user.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3UserTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.user.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3UserTokensTokenIdMutationOptions<TError, TOnMutateResult>(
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

export function getV4AliasesQueryKey(options?: Parameters<typeof client.v4.aliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases', keyArgs] as const
}

export function getV4AliasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.aliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4AliasesQueryKey>
  >({
    queryKey: getV4AliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Aliases<
  TData = Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4AliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Aliases<
  TData = Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4AliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4AliasesIdOrAliasQueryKey(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases/{idOrAlias}', params, keyArgs] as const
}

export function getV4AliasesIdOrAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AliasesIdOrAliasQueryKey>
  >({
    queryKey: getV4AliasesIdOrAliasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .aliases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4AliasesIdOrAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AliasesIdOrAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4AliasesIdOrAliasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4AliasesIdOrAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AliasesIdOrAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4AliasesIdOrAliasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4DomainsMutationKey() {
  return ['v4', '/v4/domains', 'POST'] as const
}

export function getPostV4DomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.domains.post>[0]
      options?: Parameters<typeof client.v4.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4DomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.domains.post>[0]
          options?: Parameters<typeof client.v4.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4DomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4DomainsBuyMutationKey() {
  return ['v4', '/v4/domains/buy', 'POST'] as const
}

export function getPostV4DomainsBuyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.domains.buy.post>[0]
      options?: Parameters<typeof client.v4.domains.buy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4DomainsBuyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.domains.buy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4DomainsBuy<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.domains.buy.post>[0]
          options?: Parameters<typeof client.v4.domains.buy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4DomainsBuyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4DomainsPriceQueryKey(
  options: Parameters<typeof client.v4.domains.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/price', keyArgs] as const
}

export function getV4DomainsPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(options: Parameters<typeof client.v4.domains.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4DomainsPriceQueryKey>
  >({
    queryKey: getV4DomainsPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.domains.price.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4DomainsPrice<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4DomainsPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4DomainsPrice<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4DomainsPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4DomainsStatusQueryKey(
  options: Parameters<typeof client.v4.domains.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/status', keyArgs] as const
}

export function getV4DomainsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.domains.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(options: Parameters<typeof client.v4.domains.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4DomainsStatusQueryKey>
  >({
    queryKey: getV4DomainsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.domains.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4DomainsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.domains.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4DomainsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4DomainsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.domains.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4DomainsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4DomainsDomainRecordsQueryKey(
  params: Parameters<typeof client.v4.domains>[0],
  options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/{domain}/records', params, keyArgs] as const
}

export function getV4DomainsDomainRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4DomainsDomainRecordsQueryKey>
  >({
    queryKey: getV4DomainsDomainRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .domains(params)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4DomainsDomainRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsDomainRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4DomainsDomainRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4DomainsDomainRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DomainsDomainRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4DomainsDomainRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV5DomainsQueryKey(options?: Parameters<typeof client.v5.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains', keyArgs] as const
}

export function getV5DomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.v5.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV5DomainsQueryKey>
  >({
    queryKey: getV5DomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v5.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV5Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV5DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV5DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV5Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV5DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV5DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV5DomainsDomainQueryKey(
  params: Parameters<typeof client.v5.domains>[0],
  options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains/{domain}', params, keyArgs] as const
}

export function getV5DomainsDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v5.domains>[0],
  options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV5DomainsDomainQueryKey>
  >({
    queryKey: getV5DomainsDomainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v5
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV5DomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v5.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV5DomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV5DomainsDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV5DomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v5.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV5DomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV5DomainsDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV5UserTokensQueryKey() {
  return ['v5', '/v5/user/tokens'] as const
}

export function getV5UserTokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.v5.user.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV5UserTokensQueryKey>
  >({
    queryKey: getV5UserTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v5.user.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV5UserTokens<
  TData = Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV5UserTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.user.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV5UserTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV5UserTokens<
  TData = Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV5UserTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.user.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV5UserTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV5UserTokensTokenIdQueryKey(
  params: Parameters<typeof client.v5.user.tokens>[0],
) {
  return ['v5', '/v5/user/tokens/{tokenId}', params] as const
}

export function getV5UserTokensTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v5.user.tokens>[0],
  options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV5UserTokensTokenIdQueryKey>
  >({
    queryKey: getV5UserTokensTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v5.user
        .tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV5UserTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v5.user.tokens>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV5UserTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV5UserTokensTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV5UserTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v5.user.tokens>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV5UserTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV5UserTokensTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV6DeploymentsQueryKey(
  options?: Parameters<typeof client.v6.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments', keyArgs] as const
}

export function getV6DeploymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.v6.deployments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV6DeploymentsQueryKey>
  >({
    queryKey: getV6DeploymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v6.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV6Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v6.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV6DeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV6Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v6.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV6DeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV6DeploymentsIdFilesQueryKey(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments/{id}/files', params, keyArgs] as const
}

export function getV6DeploymentsIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV6DeploymentsIdFilesQueryKey>
  >({
    queryKey: getV6DeploymentsIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v6
        .deployments(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV6DeploymentsIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV6DeploymentsIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV6DeploymentsIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV6DeploymentsIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV6DeploymentsIdFilesFileIdQueryKey(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments/{id}/files/{fileId}', params, params2, keyArgs] as const
}

export function getV6DeploymentsIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV6DeploymentsIdFilesFileIdQueryKey>
  >({
    queryKey: getV6DeploymentsIdFilesFileIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v6
        .deployments(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV6DeploymentsIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV6DeploymentsIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV6DeploymentsIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DeploymentsIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV6DeploymentsIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV6DomainsDomainMutationKey() {
  return ['v6', '/v6/domains/{domain}', 'DELETE'] as const
}

export function getDeleteV6DomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v6.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV6DomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v6.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV6DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV6DomainsDomainMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV6DomainsDomainConfigQueryKey(
  params: Parameters<typeof client.v6.domains>[0],
  options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/domains/{domain}/config', params, keyArgs] as const
}

export function getV6DomainsDomainConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV6DomainsDomainConfigQueryKey>
  >({
    queryKey: getV6DomainsDomainConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v6
        .domains(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV6DomainsDomainConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DomainsDomainConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV6DomainsDomainConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV6DomainsDomainConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV6DomainsDomainConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV6DomainsDomainConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV7CertsMutationKey() {
  return ['v7', '/v7/certs', 'PUT'] as const
}

export function getPutV7CertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v7.certs.put>[0]
      options?: Parameters<typeof client.v7.certs.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV7CertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v7.certs.put>[0]
          options?: Parameters<typeof client.v7.certs.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV7CertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV7CertsMutationKey() {
  return ['v7', '/v7/certs', 'POST'] as const
}

export function getPostV7CertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v7.certs.post>[0]
      options?: Parameters<typeof client.v7.certs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV7CertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v7.certs.post>[0]
          options?: Parameters<typeof client.v7.certs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV7CertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV7CertsIdQueryKey(
  params: Parameters<typeof client.v7.certs>[0],
  options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v7', '/v7/certs/{id}', params, keyArgs] as const
}

export function getV7CertsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV7CertsIdQueryKey>
  >({
    queryKey: getV7CertsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v7
        .certs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV7CertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV7CertsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV7CertsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV7CertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV7CertsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV7CertsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV7CertsIdMutationKey() {
  return ['v7', '/v7/certs/{id}', 'DELETE'] as const
}

export function getDeleteV7CertsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v7.certs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV7CertsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV7CertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV7CertsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV8ArtifactsMutationKey() {
  return ['v8', '/v8/artifacts', 'POST'] as const
}

export function getPostV8ArtifactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v8.artifacts.post>[0]
      options?: Parameters<typeof client.v8.artifacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV8ArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV8Artifacts<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v8.artifacts.post>[0]
          options?: Parameters<typeof client.v8.artifacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV8ArtifactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV8ArtifactsEventsMutationKey() {
  return ['v8', '/v8/artifacts/events', 'POST'] as const
}

export function getPostV8ArtifactsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v8.artifacts.events.post>[0]
      options?: Parameters<typeof client.v8.artifacts.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV8ArtifactsEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV8ArtifactsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v8.artifacts.events.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v8.artifacts.events.post>[0]
          options?: Parameters<typeof client.v8.artifacts.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV8ArtifactsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV8ArtifactsStatusQueryKey(
  options?: Parameters<typeof client.v8.artifacts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/status', keyArgs] as const
}

export function getV8ArtifactsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(options?: Parameters<typeof client.v8.artifacts.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV8ArtifactsStatusQueryKey>
  >({
    queryKey: getV8ArtifactsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v8.artifacts.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV8ArtifactsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV8ArtifactsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v8.artifacts.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV8ArtifactsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV8ArtifactsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV8ArtifactsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v8.artifacts.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV8ArtifactsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV8ArtifactsHashQueryKey(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', params, keyArgs] as const
}

export function getV8ArtifactsHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV8ArtifactsHashQueryKey>
  >({
    queryKey: getV8ArtifactsHashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v8
        .artifacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV8ArtifactsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV8ArtifactsHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV8ArtifactsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV8ArtifactsHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV8ArtifactsHashMutationKey() {
  return ['v8', '/v8/artifacts/{hash}', 'PUT'] as const
}

export function getPutV8ArtifactsHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v8.artifacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
      options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV8ArtifactsHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
          options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV8ArtifactsHashMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadV8ArtifactsHashQueryKey(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', params, keyArgs] as const
}

export function getHeadV8ArtifactsHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV8ArtifactsHashQueryKey>
  >({
    queryKey: getHeadV8ArtifactsHashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v8
        .artifacts(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV8ArtifactsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV8ArtifactsHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV8ArtifactsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV8ArtifactsHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV9ProjectsQueryKey(options?: Parameters<typeof client.v9.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects', keyArgs] as const
}

export function getV9ProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v9.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV9ProjectsQueryKey>
  >({
    queryKey: getV9ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v9.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV9Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v9.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV9ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV9Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v9.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV9ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV9ProjectsMutationKey() {
  return ['v9', '/v9/projects', 'POST'] as const
}

export function getPostV9ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v9.projects.post>[0]
      options?: Parameters<typeof client.v9.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v9.projects.post>[0]
          options?: Parameters<typeof client.v9.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV9ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV9ProjectsIdOrNameQueryKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}', params, keyArgs] as const
}

export function getV9ProjectsIdOrNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV9ProjectsIdOrNameQueryKey>
  >({
    queryKey: getV9ProjectsIdOrNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v9
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV9ProjectsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV9ProjectsIdOrNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV9ProjectsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV9ProjectsIdOrNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameMutationKey() {
  return ['v9', '/v9/projects/{idOrName}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v9.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV9ProjectsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV9ProjectsIdOrNameMutationKey() {
  return ['v9', '/v9/projects/{idOrName}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v9.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV9ProjectsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getV9ProjectsIdOrNameDomainsQueryKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/domains', params, keyArgs] as const
}

export function getV9ProjectsIdOrNameDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV9ProjectsIdOrNameDomainsQueryKey>
  >({
    queryKey: getV9ProjectsIdOrNameDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v9
        .projects(params)
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV9ProjectsIdOrNameDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV9ProjectsIdOrNameDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV9ProjectsIdOrNameDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV9ProjectsIdOrNameDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV9ProjectsIdOrNameDomainsMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains', 'POST'] as const
}

export function getPostV9ProjectsIdOrNameDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v9.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsIdOrNameDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9ProjectsIdOrNameDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV9ProjectsIdOrNameDomainsMutationOptions<TError, TOnMutateResult>(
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

export function getV9ProjectsIdOrNameDomainsDomainQueryKey(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', params, params2, keyArgs] as const
}

export function getV9ProjectsIdOrNameDomainsDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV9ProjectsIdOrNameDomainsDomainQueryKey>
  >({
    queryKey: getV9ProjectsIdOrNameDomainsDomainQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v9
        .projects(params)
        .domains(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV9ProjectsIdOrNameDomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameDomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV9ProjectsIdOrNameDomainsDomainQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV9ProjectsIdOrNameDomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameDomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV9ProjectsIdOrNameDomainsDomainQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameDomainsDomainMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(params)
        .domains(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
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
  const mutationDefaults = getDeleteV9ProjectsIdOrNameDomainsDomainMutationOptions<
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

export function getPatchV9ProjectsIdOrNameDomainsDomainMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).domains(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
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
  const mutationDefaults = getPatchV9ProjectsIdOrNameDomainsDomainMutationOptions<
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

export function getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}/verify', 'POST'] as const
}

export function getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(params)
        .domains(params2)
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9ProjectsIdOrNameDomainsDomainVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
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
  const mutationDefaults = getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationOptions<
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

export function getV9ProjectsIdOrNameEnvQueryKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/env', params, keyArgs] as const
}

export function getV9ProjectsIdOrNameEnvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV9ProjectsIdOrNameEnvQueryKey>
  >({
    queryKey: getV9ProjectsIdOrNameEnvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v9
        .projects(params)
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV9ProjectsIdOrNameEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV9ProjectsIdOrNameEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV9ProjectsIdOrNameEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV9ProjectsIdOrNameEnvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV9ProjectsIdOrNameEnvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameEnvIdMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameEnvIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameEnvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).env(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']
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
  const mutationDefaults = getDeleteV9ProjectsIdOrNameEnvIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV9ProjectsIdOrNameEnvIdMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameEnvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameEnvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(params).env(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV9ProjectsIdOrNameEnvIdMutationOptions<TError, TOnMutateResult>(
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
