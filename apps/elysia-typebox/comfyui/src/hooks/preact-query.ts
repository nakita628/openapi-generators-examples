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

export function getHealthKey() {
  return ['health'] as const
}

export function getInternalKey() {
  return ['internal'] as const
}

export function getApiAssetsQueryKey(options?: Parameters<typeof client.api.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets', keyArgs] as const
}

export function getApiAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsQueryKey>
  >({
    queryKey: getApiAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssets<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssets<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAssetsMutationKey() {
  return ['api', '/api/assets', 'POST'] as const
}

export function getPostApiAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.post>[0]
      options?: Parameters<typeof client.api.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.assets.post>[0]
          options?: Parameters<typeof client.api.assets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsIdQueryKey(params: Parameters<typeof client.api.assets>[0]) {
  return ['api', '/api/assets/{id}', params] as const
}

export function getApiAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsIdQueryKey>
  >({
    queryKey: getApiAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiAssetsIdMutationKey() {
  return ['api', '/api/assets/{id}', 'PUT'] as const
}

export function getPutApiAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.assets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.assets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAssetsIdMutationKey() {
  return ['api', '/api/assets/{id}', 'DELETE'] as const
}

export function getDeleteApiAssetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsIdContentQueryKey(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/{id}/content', params, keyArgs] as const
}

export function getApiAssetsIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsIdContentQueryKey>
  >({
    queryKey: getApiAssetsIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssetsIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssetsIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAssetsIdTagsMutationKey() {
  return ['api', '/api/assets/{id}/tags', 'POST'] as const
}

export function getPostApiAssetsIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAssetsIdTagsMutationKey() {
  return ['api', '/api/assets/{id}/tags', 'DELETE'] as const
}

export function getDeleteApiAssetsIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAssetsFromHashMutationKey() {
  return ['api', '/api/assets/from-hash', 'POST'] as const
}

export function getPostApiAssetsFromHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.assets)['from-hash']['post']>[0]
      options?: Parameters<(typeof client.api.assets)['from-hash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsFromHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets['from-hash'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsFromHash<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.assets)['from-hash']['post']>[0]
          options?: Parameters<(typeof client.api.assets)['from-hash']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsFromHashMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiAssetsHashHashQueryKey(
  params: Parameters<typeof client.api.assets.hash>[0],
) {
  return ['api', '/api/assets/hash/{hash}', params] as const
}

export function getHeadApiAssetsHashHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets.hash>[0],
  options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
  >({
    queryKey: getHeadApiAssetsHashHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets
        .hash(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadApiAssetsHashHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets.hash>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadApiAssetsHashHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadApiAssetsHashHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets.hash>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadApiAssetsHashHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiAssetsPruneMutationKey() {
  return ['api', '/api/assets/prune', 'POST'] as const
}

export function getPostApiAssetsPruneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.prune.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.prune.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.assets.prune.post>[0]
      options?: Parameters<typeof client.api.assets.prune.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsPruneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.prune.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.prune.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.prune.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.assets.prune.post>[0]
          options?: Parameters<typeof client.api.assets.prune.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsPruneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAssetsSeedMutationKey() {
  return ['api', '/api/assets/seed', 'POST'] as const
}

export function getPostApiAssetsSeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.seed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.seed.post>[0]
      options?: Parameters<typeof client.api.assets.seed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsSeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.seed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsSeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.seed.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.assets.seed.post>[0]
          options?: Parameters<typeof client.api.assets.seed.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsSeedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAssetsSeedCancelMutationKey() {
  return ['api', '/api/assets/seed/cancel', 'POST'] as const
}

export function getPostApiAssetsSeedCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.assets.seed.cancel.post>[0]
      options?: Parameters<typeof client.api.assets.seed.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsSeedCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.seed.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsSeedCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.assets.seed.cancel.post>[0]
          options?: Parameters<typeof client.api.assets.seed.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsSeedCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsSeedStatusQueryKey() {
  return ['api', '/api/assets/seed/status'] as const
}

export function getApiAssetsSeedStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.seed.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsSeedStatusQueryKey>
  >({
    queryKey: getApiAssetsSeedStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.seed.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssetsSeedStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsSeedStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.seed.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsSeedStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssetsSeedStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsSeedStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.seed.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsSeedStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAssetsTagsRefineQueryKey(
  options?: Parameters<typeof client.api.assets.tags.refine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/tags/refine', keyArgs] as const
}

export function getApiAssetsTagsRefineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.tags.refine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsTagsRefineQueryKey>
  >({
    queryKey: getApiAssetsTagsRefineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.tags.refine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssetsTagsRefine<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsTagsRefineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.tags.refine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsTagsRefineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssetsTagsRefine<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsTagsRefineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.tags.refine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsTagsRefineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBillingChurnkeyAuthQueryKey() {
  return ['api', '/api/billing/churnkey/auth'] as const
}

export function getApiBillingChurnkeyAuthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
  >({
    queryKey: getApiBillingChurnkeyAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.billing.churnkey.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiBillingChurnkeyAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBillingChurnkeyAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBillingChurnkeyAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBillingChurnkeyAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDefaultWorkflowQueryKey() {
  return ['api', '/api/default_workflow'] as const
}

export function getApiDefaultWorkflowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(options?: Parameters<typeof client.api.default_workflow.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.default_workflow.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDefaultWorkflowQueryKey>
  >({
    queryKey: getApiDefaultWorkflowQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.default_workflow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDefaultWorkflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.default_workflow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDefaultWorkflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.default_workflow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDefaultWorkflowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDefaultWorkflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.default_workflow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDefaultWorkflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.default_workflow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDefaultWorkflowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiDeployBundleMutationKey() {
  return ['api', '/api/deploy/bundle', 'POST'] as const
}

export function getPostApiDeployBundleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.deploy.bundle.post>[0]
      options?: Parameters<typeof client.api.deploy.bundle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDeployBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.deploy.bundle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDeployBundle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.deploy.bundle.post>[0]
          options?: Parameters<typeof client.api.deploy.bundle.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDeployBundleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDeploySummaryQueryKey() {
  return ['api', '/api/deploy/summary'] as const
}

export function getApiDeploySummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.deploy.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.deploy.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDeploySummaryQueryKey>
  >({
    queryKey: getApiDeploySummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.deploy.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDeploySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.deploy.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDeploySummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.deploy.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDeploySummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDeploySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.deploy.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDeploySummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.deploy.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDeploySummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiEmbeddingsQueryKey() {
  return ['api', '/api/embeddings'] as const
}

export function getApiEmbeddingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.embeddings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmbeddingsQueryKey>
  >({
    queryKey: getApiEmbeddingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.embeddings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEmbeddings<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEmbeddingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEmbeddings<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEmbeddingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiExperimentModelsQueryKey() {
  return ['api', '/api/experiment/models'] as const
}

export function getApiExperimentModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(options?: Parameters<typeof client.api.experiment.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.experiment.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExperimentModelsQueryKey>
  >({
    queryKey: getApiExperimentModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.experiment.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiExperimentModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.experiment.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExperimentModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.experiment.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiExperimentModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiExperimentModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.experiment.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExperimentModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.experiment.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiExperimentModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiExperimentModelsFolderQueryKey(
  params: Parameters<typeof client.api.experiment.models>[0],
) {
  return ['api', '/api/experiment/models/{folder}', params] as const
}

export function getApiExperimentModelsFolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.experiment.models>[0],
  options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExperimentModelsFolderQueryKey>
  >({
    queryKey: getApiExperimentModelsFolderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.experiment
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiExperimentModelsFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.experiment.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExperimentModelsFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiExperimentModelsFolderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiExperimentModelsFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.experiment.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExperimentModelsFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiExperimentModelsFolderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiExtensionsQueryKey() {
  return ['api', '/api/extensions'] as const
}

export function getApiExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExtensionsQueryKey>
  >({
    queryKey: getApiExtensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFeaturesQueryKey() {
  return ['api', '/api/features'] as const
}

export function getApiFeaturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(options?: Parameters<typeof client.api.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeaturesQueryKey>
  >({
    queryKey: getApiFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiFeedbackMutationKey() {
  return ['api', '/api/feedback', 'POST'] as const
}

export function getPostApiFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.feedback.post>[0]
      options?: Parameters<typeof client.api.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.feedback.post>[0]
          options?: Parameters<typeof client.api.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilesMaskLayersQueryKey(
  options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/files/mask-layers', keyArgs] as const
}

export function getApiFilesMaskLayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFilesMaskLayersQueryKey>
  >({
    queryKey: getApiFilesMaskLayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.files['mask-layers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFilesMaskLayers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilesMaskLayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFilesMaskLayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFilesMaskLayers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFilesMaskLayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFilesMaskLayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiFreeMutationKey() {
  return ['api', '/api/free', 'POST'] as const
}

export function getPostApiFreeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.free.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.free.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.free.post>[0]
      options?: Parameters<typeof client.api.free.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.free.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFree<
  TError = Exclude<Awaited<ReturnType<typeof client.api.free.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.free.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.free.post>[0]
          options?: Parameters<typeof client.api.free.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFreeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGlobalSubgraphsQueryKey() {
  return ['api', '/api/global_subgraphs'] as const
}

export function getApiGlobalSubgraphsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.global_subgraphs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGlobalSubgraphsQueryKey>
  >({
    queryKey: getApiGlobalSubgraphsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.global_subgraphs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGlobalSubgraphs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGlobalSubgraphsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.global_subgraphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGlobalSubgraphsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGlobalSubgraphs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGlobalSubgraphsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.global_subgraphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGlobalSubgraphsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGlobalSubgraphsIdQueryKey(
  params: Parameters<typeof client.api.global_subgraphs>[0],
) {
  return ['api', '/api/global_subgraphs/{id}', params] as const
}

export function getApiGlobalSubgraphsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.global_subgraphs>[0],
  options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
  >({
    queryKey: getApiGlobalSubgraphsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .global_subgraphs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiGlobalSubgraphsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.global_subgraphs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiGlobalSubgraphsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiGlobalSubgraphsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.global_subgraphs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiGlobalSubgraphsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiHistoryMutationKey() {
  return ['api', '/api/history', 'POST'] as const
}

export function getPostApiHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.history.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.history.post>[0]
      options?: Parameters<typeof client.api.history.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.history.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.history.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.history.post>[0]
          options?: Parameters<typeof client.api.history.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHistoryV2QueryKey(options?: Parameters<typeof client.api.history_v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/history_v2', keyArgs] as const
}

export function getApiHistoryV2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(options?: Parameters<typeof client.api.history_v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHistoryV2QueryKey>
  >({
    queryKey: getApiHistoryV2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.history_v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiHistoryV2<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHistoryV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.history_v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiHistoryV2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiHistoryV2<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHistoryV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.history_v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiHistoryV2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiHistoryV2PromptIdQueryKey(
  params: Parameters<typeof client.api.history_v2>[0],
) {
  return ['api', '/api/history_v2/{prompt_id}', params] as const
}

export function getApiHistoryV2PromptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.history_v2>[0],
  options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
  >({
    queryKey: getApiHistoryV2PromptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .history_v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiHistoryV2PromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.history_v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiHistoryV2PromptIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiHistoryV2PromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.history_v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiHistoryV2PromptIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiI18nQueryKey() {
  return ['api', '/api/i18n'] as const
}

export function getApiI18nQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(options?: Parameters<typeof client.api.i18n.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiI18nQueryKey>
  >({
    queryKey: getApiI18nQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.i18n.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiI18n<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiI18nQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.i18n.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiI18nQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiI18n<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiI18nQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.i18n.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiI18nQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInterruptMutationKey() {
  return ['api', '/api/interrupt', 'POST'] as const
}

export function getPostApiInterruptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.interrupt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.interrupt.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.interrupt.post>[0]
      options?: Parameters<typeof client.api.interrupt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInterruptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.interrupt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInterrupt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.interrupt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.interrupt.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.interrupt.post>[0]
          options?: Parameters<typeof client.api.interrupt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInterruptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobJobIdStatusQueryKey(params: Parameters<typeof client.api.job>[0]) {
  return ['api', '/api/job/{job_id}/status', params] as const
}

export function getApiJobJobIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.job>[0],
  options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobJobIdStatusQueryKey>
  >({
    queryKey: getApiJobJobIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .job(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobJobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobJobIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobJobIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobJobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobJobIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobJobIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsQueryKey>
  >({
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJobsJobIdQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}', params, keyArgs] as const
}

export function getApiJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsJobIdQueryKey>
  >({
    queryKey: getApiJobsJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJobsJobIdAssetsQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}/assets', params, keyArgs] as const
}

export function getApiJobsJobIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
  >({
    queryKey: getApiJobsJobIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsJobIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsJobIdAssetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsJobIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsJobIdAssetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiJobsJobIdCancelMutationKey() {
  return ['api', '/api/jobs/{job_id}/cancel', 'POST'] as const
}

export function getPostApiJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiJobsCancelMutationKey() {
  return ['api', '/api/jobs/cancel', 'POST'] as const
}

export function getPostApiJobsCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jobs.cancel.post>[0]
      options?: Parameters<typeof client.api.jobs.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jobs.cancel.post>[0]
          options?: Parameters<typeof client.api.jobs.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiNodeReplacementsQueryKey() {
  return ['api', '/api/node_replacements'] as const
}

export function getApiNodeReplacementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.node_replacements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.node_replacements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNodeReplacementsQueryKey>
  >({
    queryKey: getApiNodeReplacementsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.node_replacements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNodeReplacements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.node_replacements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNodeReplacementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.node_replacements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiNodeReplacementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNodeReplacements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.node_replacements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNodeReplacementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.node_replacements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiNodeReplacementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiObjectInfoQueryKey() {
  return ['api', '/api/object_info'] as const
}

export function getApiObjectInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.object_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiObjectInfoQueryKey>
  >({
    queryKey: getApiObjectInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.object_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiObjectInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiObjectInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.object_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiObjectInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiObjectInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiObjectInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.object_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiObjectInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPromptQueryKey() {
  return ['api', '/api/prompt'] as const
}

export function getApiPromptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prompt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPromptQueryKey>
  >({
    queryKey: getApiPromptQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prompt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPrompt<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPromptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prompt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPromptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPrompt<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPromptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prompt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPromptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPromptMutationKey() {
  return ['api', '/api/prompt', 'POST'] as const
}

export function getPostApiPromptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.prompt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.prompt.post>[0]
      options?: Parameters<typeof client.api.prompt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPromptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prompt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPrompt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.prompt.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.prompt.post>[0]
          options?: Parameters<typeof client.api.prompt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPromptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQueueQueryKey() {
  return ['api', '/api/queue'] as const
}

export function getApiQueueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(options?: Parameters<typeof client.api.queue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueueQueryKey>
  >({
    queryKey: getApiQueueQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQueue<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiQueue<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiQueueMutationKey() {
  return ['api', '/api/queue', 'POST'] as const
}

export function getPostApiQueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.queue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.queue.post>[0]
      options?: Parameters<typeof client.api.queue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.queue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.queue.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.queue.post>[0]
          options?: Parameters<typeof client.api.queue.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSettingsQueryKey() {
  return ['api', '/api/settings'] as const
}

export function getApiSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsQueryKey>
  >({
    queryKey: getApiSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSettingsMutationKey() {
  return ['api', '/api/settings', 'POST'] as const
}

export function getPostApiSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.settings.post>[0]
      options?: Parameters<typeof client.api.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.settings.post>[0]
          options?: Parameters<typeof client.api.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSettingsIdQueryKey(params: Parameters<typeof client.api.settings>[0]) {
  return ['api', '/api/settings/{id}', params] as const
}

export function getApiSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsIdQueryKey>
  >({
    queryKey: getApiSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSettingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSettingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSettingsIdMutationKey() {
  return ['api', '/api/settings/{id}', 'POST'] as const
}

export function getPostApiSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.settings>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.settings>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSettingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSystemStatsQueryKey() {
  return ['api', '/api/system_stats'] as const
}

export function getApiSystemStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system_stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemStatsQueryKey>
  >({
    queryKey: getApiSystemStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksQueryKey>
  >({
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTasksTaskIdQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{task_id}', params] as const
}

export function getApiTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksTaskIdQueryKey>
  >({
    queryKey: getApiTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUploadImageMutationKey() {
  return ['api', '/api/upload/image', 'POST'] as const
}

export function getPostApiUploadImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.upload.image.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.upload.image.post>[0]
      options?: Parameters<typeof client.api.upload.image.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload.image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUploadImage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.upload.image.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.upload.image.post>[0]
          options?: Parameters<typeof client.api.upload.image.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUploadMaskMutationKey() {
  return ['api', '/api/upload/mask', 'POST'] as const
}

export function getPostApiUploadMaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.mask.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.upload.mask.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.upload.mask.post>[0]
      options?: Parameters<typeof client.api.upload.mask.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadMaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload.mask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUploadMask<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.mask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.upload.mask.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.upload.mask.post>[0]
          options?: Parameters<typeof client.api.upload.mask.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadMaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUserdataQueryKey(options?: Parameters<typeof client.api.userdata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/userdata', keyArgs] as const
}

export function getApiUserdataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.userdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataQueryKey>
  >({
    queryKey: getApiUserdataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.userdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserdata<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.userdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserdataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserdata<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.userdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserdataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUserdataFileQueryKey(params: Parameters<typeof client.api.userdata>[0]) {
  return ['api', '/api/userdata/{file}', params] as const
}

export function getApiUserdataFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataFileQueryKey>
  >({
    queryKey: getApiUserdataFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .userdata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserdataFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserdataFileQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserdataFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserdataFileQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserdataFileMutationKey() {
  return ['api', '/api/userdata/{file}', 'POST'] as const
}

export function getPostApiUserdataFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.userdata>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.userdata>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.userdata>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserdataFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiUserdataFileMutationKey() {
  return ['api', '/api/userdata/{file}', 'DELETE'] as const
}

export function getDeleteApiUserdataFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserdataFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserdataFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserdataFileMoveDestMutationKey() {
  return ['api', '/api/userdata/{file}/move/{dest}', 'POST'] as const
}

export function getPostApiUserdataFileMoveDestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  params2: Parameters<ReturnType<typeof client.api.userdata>['move']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFileMoveDestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).move(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFileMoveDest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  params2: Parameters<ReturnType<typeof client.api.userdata>['move']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']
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
  const mutationDefaults = getPostApiUserdataFileMoveDestMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserdataFilePublishQueryKey(
  params: Parameters<typeof client.api.userdata>[0],
) {
  return ['api', '/api/userdata/{file}/publish', params] as const
}

export function getApiUserdataFilePublishQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataFilePublishQueryKey>
  >({
    queryKey: getApiUserdataFilePublishQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .userdata(params)
        .publish.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserdataFilePublish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataFilePublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserdataFilePublishQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserdataFilePublish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserdataFilePublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserdataFilePublishQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUserdataFilePublishMutationKey() {
  return ['api', '/api/userdata/{file}/publish', 'POST'] as const
}

export function getPostApiUserdataFilePublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFilePublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFilePublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserdataFilePublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersQueryKey() {
  return ['api', '/api/users'] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiVhsQueryvideoQueryKey(
  options: Parameters<typeof client.api.vhs.queryvideo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/vhs/queryvideo', keyArgs] as const
}

export function getApiVhsQueryvideoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(options: Parameters<typeof client.api.vhs.queryvideo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVhsQueryvideoQueryKey>
  >({
    queryKey: getApiVhsQueryvideoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.vhs.queryvideo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVhsQueryvideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVhsQueryvideoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vhs.queryvideo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiVhsQueryvideoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVhsQueryvideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVhsQueryvideoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vhs.queryvideo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiVhsQueryvideoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiViewQueryKey(options: Parameters<typeof client.api.view.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/view', keyArgs] as const
}

export function getApiViewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(options: Parameters<typeof client.api.view.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiViewQueryKey>
  >({
    queryKey: getApiViewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.view.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiView<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.view.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiViewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiView<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.view.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiViewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiWorkflowTemplatesQueryKey() {
  return ['api', '/api/workflow_templates'] as const
}

export function getApiWorkflowTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.workflow_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflow_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowTemplatesQueryKey>
  >({
    queryKey: getApiWorkflowTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflow_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorkflowTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflow_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWorkflowTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWorkflowTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflow_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWorkflowTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiWorkflowsQueryKey(options?: Parameters<typeof client.api.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/workflows', keyArgs] as const
}

export function getApiWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.api.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsQueryKey>
  >({
    queryKey: getApiWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWorkflowsMutationKey() {
  return ['api', '/api/workflows', 'POST'] as const
}

export function getPostApiWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.workflows.post>[0]
      options?: Parameters<typeof client.api.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.workflows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.workflows.post>[0]
          options?: Parameters<typeof client.api.workflows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWorkflowsWorkflowIdQueryKey(
  params: Parameters<typeof client.api.workflows>[0],
) {
  return ['api', '/api/workflows/{workflow_id}', params] as const
}

export function getApiWorkflowsWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getApiWorkflowsWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/workflows/{workflow_id}', 'DELETE'] as const
}

export function getDeleteApiWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/workflows/{workflow_id}', 'PATCH'] as const
}

export function getPatchApiWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.workflows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.workflows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiWorkflowsWorkflowIdContentQueryKey(
  params: Parameters<typeof client.api.workflows>[0],
) {
  return ['api', '/api/workflows/{workflow_id}/content', params] as const
}

export function getApiWorkflowsWorkflowIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
  >({
    queryKey: getApiWorkflowsWorkflowIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .workflows(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorkflowsWorkflowIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWorkflowsWorkflowIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWorkflowsWorkflowIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWorkflowsWorkflowIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiWorkflowsWorkflowIdForkMutationKey() {
  return ['api', '/api/workflows/{workflow_id}/fork', 'POST'] as const
}

export function getPostApiWorkflowsWorkflowIdForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsWorkflowIdForkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorkflowsWorkflowIdFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsWorkflowIdForkMutationOptions<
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

export function getPostApiWorkflowsWorkflowIdVersionsMutationKey() {
  return ['api', '/api/workflows/{workflow_id}/versions', 'POST'] as const
}

export function getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsWorkflowIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorkflowsWorkflowIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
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

export function getApiWorkflowsPublishedShareIdQueryKey(
  params: Parameters<typeof client.api.workflows.published>[0],
) {
  return ['api', '/api/workflows/published/{share_id}', params] as const
}

export function getApiWorkflowsPublishedShareIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows.published>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
  >({
    queryKey: getApiWorkflowsPublishedShareIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflows
        .published(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorkflowsPublishedShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows.published>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWorkflowsPublishedShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWorkflowsPublishedShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows.published>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWorkflowsPublishedShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalFolderPathsQueryKey() {
  return ['internal', '/internal/folder_paths'] as const
}

export function getInternalFolderPathsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.folder_paths.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.folder_paths.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalFolderPathsQueryKey>
  >({
    queryKey: getInternalFolderPathsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.folder_paths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalFolderPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalFolderPathsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.folder_paths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalFolderPathsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalFolderPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalFolderPathsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.folder_paths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalFolderPathsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalLogsQueryKey() {
  return ['internal', '/internal/logs'] as const
}

export function getInternalLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalLogsQueryKey>
  >({
    queryKey: getInternalLogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalLogs<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalLogs<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalLogsRawQueryKey() {
  return ['internal', '/internal/logs/raw'] as const
}

export function getInternalLogsRawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.logs.raw.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.logs.raw.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalLogsRawQueryKey>
  >({
    queryKey: getInternalLogsRawQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.logs.raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalLogsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal.logs.raw.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalLogsRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalLogsRawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalLogsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal.logs.raw.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalLogsRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalLogsRawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchInternalLogsSubscribeMutationKey() {
  return ['internal', '/internal/logs/subscribe', 'PATCH'] as const
}

export function getPatchInternalLogsSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.internal.logs.subscribe.patch>[0]
      options?: Parameters<typeof client.internal.logs.subscribe.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInternalLogsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal.logs.subscribe.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInternalLogsSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.internal.logs.subscribe.patch>[0]
          options?: Parameters<typeof client.internal.logs.subscribe.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInternalLogsSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
