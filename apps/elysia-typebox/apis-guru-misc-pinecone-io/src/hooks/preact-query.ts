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

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getDescribeIndexStatsKey() {
  return ['describe_index_stats'] as const
}

export function getIndexesKey() {
  return ['indexes'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getVectorsKey() {
  return ['vectors'] as const
}

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.post>[0]
          options?: Parameters<typeof client.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionNameQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collectionName}', params] as const
}

export function getCollectionsCollectionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionNameQueryKey>
  >({
    queryKey: getCollectionsCollectionNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCollectionsCollectionNameMutationKey() {
  return ['collections', '/collections/{collectionName}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionNameMutationOptions<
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

export function getPostDescribeIndexStatsMutationKey() {
  return ['describe_index_stats', '/describe_index_stats', 'POST'] as const
}

export function getPostDescribeIndexStatsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describe_index_stats.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describe_index_stats.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describe_index_stats.post>[0]
      options?: Parameters<typeof client.describe_index_stats.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeIndexStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describe_index_stats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeIndexStats<
  TError = Exclude<Awaited<ReturnType<typeof client.describe_index_stats.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.describe_index_stats.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.describe_index_stats.post>[0]
          options?: Parameters<typeof client.describe_index_stats.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescribeIndexStatsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesQueryKey() {
  return ['indexes', '/indexes'] as const
}

export function getIndexesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesQueryKey>
  >({
    queryKey: getIndexesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesMutationKey() {
  return ['indexes', '/indexes', 'POST'] as const
}

export function getPostIndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.post>[0]
      options?: Parameters<typeof client.indexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.post>[0]
          options?: Parameters<typeof client.indexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesIndexNameQueryKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexName}', params] as const
}

export function getIndexesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexNameQueryKey>
  >({
    queryKey: getIndexesIndexNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIndexesIndexNameMutationKey() {
  return ['indexes', '/indexes/{indexName}', 'DELETE'] as const
}

export function getDeleteIndexesIndexNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesIndexNameMutationKey() {
  return ['indexes', '/indexes/{indexName}', 'PATCH'] as const
}

export function getPatchIndexesIndexNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesIndexNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueryMutationKey() {
  return ['query', '/query', 'POST'] as const
}

export function getPostQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.post>[0]
      options?: Parameters<typeof client.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.post>[0]
          options?: Parameters<typeof client.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVectorsDeleteMutationKey() {
  return ['vectors', '/vectors/delete', 'POST'] as const
}

export function getPostVectorsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vectors.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vectors.delete.post>[0]
      options?: Parameters<typeof client.vectors.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVectorsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vectors.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVectorsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vectors.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vectors.delete.post>[0]
          options?: Parameters<typeof client.vectors.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVectorsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVectorsFetchMutationKey() {
  return ['vectors', '/vectors/fetch', 'POST'] as const
}

export function getPostVectorsFetchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vectors.fetch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vectors.fetch.post>[0]
      options?: Parameters<typeof client.vectors.fetch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVectorsFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vectors.fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVectorsFetch<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vectors.fetch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vectors.fetch.post>[0]
          options?: Parameters<typeof client.vectors.fetch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVectorsFetchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVectorsUpdateMutationKey() {
  return ['vectors', '/vectors/update', 'POST'] as const
}

export function getPostVectorsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vectors.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vectors.update.post>[0]
      options?: Parameters<typeof client.vectors.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVectorsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vectors.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVectorsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vectors.update.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vectors.update.post>[0]
          options?: Parameters<typeof client.vectors.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVectorsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVectorsUpsertMutationKey() {
  return ['vectors', '/vectors/upsert', 'POST'] as const
}

export function getPostVectorsUpsertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vectors.upsert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vectors.upsert.post>[0]
      options?: Parameters<typeof client.vectors.upsert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVectorsUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vectors.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVectorsUpsert<
  TError = Exclude<Awaited<ReturnType<typeof client.vectors.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vectors.upsert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vectors.upsert.post>[0]
          options?: Parameters<typeof client.vectors.upsert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVectorsUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
