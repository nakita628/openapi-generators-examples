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

export function getAliasesKey() {
  return ['aliases'] as const
}

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getCurationSetsKey() {
  return ['curation_sets'] as const
}

export function getDebugKey() {
  return ['debug'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getMetricsJsonKey() {
  return ['metrics.json'] as const
}

export function getMultiSearchKey() {
  return ['multi_search'] as const
}

export function getNlSearchModelsKey() {
  return ['nl_search_models'] as const
}

export function getOperationsKey() {
  return ['operations'] as const
}

export function getPresetsKey() {
  return ['presets'] as const
}

export function getStatsJsonKey() {
  return ['stats.json'] as const
}

export function getStemmingKey() {
  return ['stemming'] as const
}

export function getStopwordsKey() {
  return ['stopwords'] as const
}

export function getSynonymSetsKey() {
  return ['synonym_sets'] as const
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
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
    queryKey: getCollectionsQueryKey(options),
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

export function getPatchCollectionsCollectionNameMutationKey() {
  return ['collections', '/collections/{collectionName}', 'PATCH'] as const
}

export function getPatchCollectionsCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCollectionsCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCollectionsCollectionNameMutationOptions<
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

export function getPostCollectionsCollectionNameDocumentsMutationKey() {
  return ['collections', '/collections/{collectionName}/documents', 'POST'] as const
}

export function getPostCollectionsCollectionNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['documents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsCollectionNameDocumentsMutationOptions<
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

export function getDeleteCollectionsCollectionNameDocumentsMutationKey() {
  return ['collections', '/collections/{collectionName}/documents', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['documents']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['documents']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['documents']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['documents']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionNameDocumentsMutationOptions<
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

export function getPatchCollectionsCollectionNameDocumentsMutationKey() {
  return ['collections', '/collections/{collectionName}/documents', 'PATCH'] as const
}

export function getPatchCollectionsCollectionNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['documents']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['documents']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCollectionsCollectionNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['documents']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['documents']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCollectionsCollectionNameDocumentsMutationOptions<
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

export function getCollectionsCollectionNameDocumentsSearchQueryKey(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionName}/documents/search', params, keyArgs] as const
}

export function getCollectionsCollectionNameDocumentsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionNameDocumentsSearchQueryKey>
  >({
    queryKey: getCollectionsCollectionNameDocumentsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .documents.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionNameDocumentsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCollectionsCollectionNameDocumentsSearchQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionNameDocumentsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionNameDocumentsSearchQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSynonymSetsQueryKey() {
  return ['synonym_sets', '/synonym_sets'] as const
}

export function getSynonymSetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.synonym_sets.get>>['error'], null>,
>(options?: Parameters<typeof client.synonym_sets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSynonymSetsQueryKey>
  >({
    queryKey: getSynonymSetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.synonym_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSynonymSets<
  TData = Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.synonym_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.synonym_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSynonymSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSynonymSets<
  TData = Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.synonym_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.synonym_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSynonymSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSynonymSetsSynonymSetNameQueryKey(
  params: Parameters<typeof client.synonym_sets>[0],
) {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}', params] as const
}

export function getSynonymSetsSynonymSetNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: Parameters<ReturnType<typeof client.synonym_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSynonymSetsSynonymSetNameQueryKey>
  >({
    queryKey: getSynonymSetsSynonymSetNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .synonym_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSynonymSetsSynonymSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.synonym_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSynonymSetsSynonymSetNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSynonymSetsSynonymSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.synonym_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSynonymSetsSynonymSetNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSynonymSetsSynonymSetNameMutationKey() {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}', 'PUT'] as const
}

export function getPutSynonymSetsSynonymSetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.synonym_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.synonym_sets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.synonym_sets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSynonymSetsSynonymSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synonym_sets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSynonymSetsSynonymSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.synonym_sets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.synonym_sets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSynonymSetsSynonymSetNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSynonymSetsSynonymSetNameMutationKey() {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}', 'DELETE'] as const
}

export function getDeleteSynonymSetsSynonymSetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.synonym_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.synonym_sets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.synonym_sets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSynonymSetsSynonymSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synonym_sets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSynonymSetsSynonymSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.synonym_sets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.synonym_sets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSynonymSetsSynonymSetNameMutationOptions<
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

export function getSynonymSetsSynonymSetNameItemsQueryKey(
  params: Parameters<typeof client.synonym_sets>[0],
) {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}/items', params] as const
}

export function getSynonymSetsSynonymSetNameItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: Parameters<ReturnType<typeof client.synonym_sets>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSynonymSetsSynonymSetNameItemsQueryKey>
  >({
    queryKey: getSynonymSetsSynonymSetNameItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .synonym_sets(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSynonymSetsSynonymSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.synonym_sets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSynonymSetsSynonymSetNameItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSynonymSetsSynonymSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.synonym_sets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSynonymSetsSynonymSetNameItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSynonymSetsSynonymSetNameItemsItemIdQueryKey(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
) {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}/items/{itemId}', params, params2] as const
}

export function getSynonymSetsSynonymSetNameItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSynonymSetsSynonymSetNameItemsItemIdQueryKey>
  >({
    queryKey: getSynonymSetsSynonymSetNameItemsItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .synonym_sets(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSynonymSetsSynonymSetNameItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSynonymSetsSynonymSetNameItemsItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSynonymSetsSynonymSetNameItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsSynonymSetNameItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSynonymSetsSynonymSetNameItemsItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSynonymSetsSynonymSetNameItemsItemIdMutationKey() {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}/items/{itemId}', 'PUT'] as const
}

export function getPutSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSynonymSetsSynonymSetNameItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synonym_sets(params).items(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSynonymSetsSynonymSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']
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
  const mutationDefaults = getPutSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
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

export function getDeleteSynonymSetsSynonymSetNameItemsItemIdMutationKey() {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}/items/{itemId}', 'DELETE'] as const
}

export function getDeleteSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSynonymSetsSynonymSetNameItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synonym_sets(params).items(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSynonymSetsSynonymSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.synonym_sets>[0],
  params2: Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']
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
  const mutationDefaults = getDeleteSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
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

export function getCurationSetsQueryKey() {
  return ['curation_sets', '/curation_sets'] as const
}

export function getCurationSetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curation_sets.get>>['error'], null>,
>(options?: Parameters<typeof client.curation_sets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurationSetsQueryKey>
  >({
    queryKey: getCurationSetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.curation_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCurationSets<
  TData = Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curation_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.curation_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCurationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCurationSets<
  TData = Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curation_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.curation_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCurationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCurationSetsCurationSetNameQueryKey(
  params: Parameters<typeof client.curation_sets>[0],
) {
  return ['curation_sets', '/curation_sets/{curationSetName}', params] as const
}

export function getCurationSetsCurationSetNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: Parameters<ReturnType<typeof client.curation_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCurationSetsCurationSetNameQueryKey>
  >({
    queryKey: getCurationSetsCurationSetNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .curation_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCurationSetsCurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curation_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCurationSetsCurationSetNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCurationSetsCurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curation_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCurationSetsCurationSetNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCurationSetsCurationSetNameMutationKey() {
  return ['curation_sets', '/curation_sets/{curationSetName}', 'PUT'] as const
}

export function getPutCurationSetsCurationSetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.curation_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curation_sets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.curation_sets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.curation_sets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCurationSetsCurationSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.curation_sets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCurationSetsCurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.curation_sets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.curation_sets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCurationSetsCurationSetNameMutationOptions<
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

export function getDeleteCurationSetsCurationSetNameMutationKey() {
  return ['curation_sets', '/curation_sets/{curationSetName}', 'DELETE'] as const
}

export function getDeleteCurationSetsCurationSetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.curation_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curation_sets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.curation_sets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.curation_sets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCurationSetsCurationSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.curation_sets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCurationSetsCurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.curation_sets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.curation_sets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCurationSetsCurationSetNameMutationOptions<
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

export function getCurationSetsCurationSetNameItemsQueryKey(
  params: Parameters<typeof client.curation_sets>[0],
) {
  return ['curation_sets', '/curation_sets/{curationSetName}/items', params] as const
}

export function getCurationSetsCurationSetNameItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: Parameters<ReturnType<typeof client.curation_sets>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCurationSetsCurationSetNameItemsQueryKey>
  >({
    queryKey: getCurationSetsCurationSetNameItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .curation_sets(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCurationSetsCurationSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curation_sets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCurationSetsCurationSetNameItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCurationSetsCurationSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curation_sets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCurationSetsCurationSetNameItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCurationSetsCurationSetNameItemsItemIdQueryKey(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
) {
  return [
    'curation_sets',
    '/curation_sets/{curationSetName}/items/{itemId}',
    params,
    params2,
  ] as const
}

export function getCurationSetsCurationSetNameItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCurationSetsCurationSetNameItemsItemIdQueryKey>
  >({
    queryKey: getCurationSetsCurationSetNameItemsItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .curation_sets(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCurationSetsCurationSetNameItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCurationSetsCurationSetNameItemsItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCurationSetsCurationSetNameItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsCurationSetNameItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCurationSetsCurationSetNameItemsItemIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCurationSetsCurationSetNameItemsItemIdMutationKey() {
  return ['curation_sets', '/curation_sets/{curationSetName}/items/{itemId}', 'PUT'] as const
}

export function getPutCurationSetsCurationSetNameItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCurationSetsCurationSetNameItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.curation_sets(params).items(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCurationSetsCurationSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']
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
  const mutationDefaults = getPutCurationSetsCurationSetNameItemsItemIdMutationOptions<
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

export function getDeleteCurationSetsCurationSetNameItemsItemIdMutationKey() {
  return ['curation_sets', '/curation_sets/{curationSetName}/items/{itemId}', 'DELETE'] as const
}

export function getDeleteCurationSetsCurationSetNameItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCurationSetsCurationSetNameItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .curation_sets(params)
        .items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCurationSetsCurationSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.curation_sets>[0],
  params2: Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']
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
  const mutationDefaults = getDeleteCurationSetsCurationSetNameItemsItemIdMutationOptions<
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

export function getCollectionsCollectionNameDocumentsExportQueryKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionName}/documents/export', params, keyArgs] as const
}

export function getCollectionsCollectionNameDocumentsExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionNameDocumentsExportQueryKey>
  >({
    queryKey: getCollectionsCollectionNameDocumentsExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .documents.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionNameDocumentsExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionNameDocumentsExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionNameDocumentsExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionNameDocumentsExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionNameDocumentsImportMutationKey() {
  return ['collections', '/collections/{collectionName}/documents/import', 'POST'] as const
}

export function getPostCollectionsCollectionNameDocumentsImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['documents']['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['documents']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionNameDocumentsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).documents.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionNameDocumentsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['documents']['import']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.collections>['documents']['import']['post']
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
  const mutationDefaults = getPostCollectionsCollectionNameDocumentsImportMutationOptions<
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

export function getCollectionsCollectionNameDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collections',
    '/collections/{collectionName}/documents/{documentId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCollectionsCollectionNameDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionNameDocumentsDocumentIdQueryKey>
  >({
    queryKey: getCollectionsCollectionNameDocumentsDocumentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionNameDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionNameDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionNameDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionNameDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCollectionsCollectionNameDocumentsDocumentIdMutationKey() {
  return ['collections', '/collections/{collectionName}/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['documents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionNameDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .documents(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['documents']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['documents']>['delete']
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
  const mutationDefaults = getDeleteCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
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

export function getPatchCollectionsCollectionNameDocumentsDocumentIdMutationKey() {
  return ['collections', '/collections/{collectionName}/documents/{documentId}', 'PATCH'] as const
}

export function getPatchCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['documents']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCollectionsCollectionNameDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .documents(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCollectionsCollectionNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.collections>['documents']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['documents']>['patch']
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
  const mutationDefaults = getPatchCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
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

export function getConversationsModelsQueryKey() {
  return ['conversations', '/conversations/models'] as const
}

export function getConversationsModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsModelsQueryKey>
  >({
    queryKey: getConversationsModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsModelsMutationKey() {
  return ['conversations', '/conversations/models', 'POST'] as const
}

export function getPostConversationsModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.models.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.models.post>[0]
      options?: Parameters<typeof client.conversations.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsModels<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.models.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.models.post>[0]
          options?: Parameters<typeof client.conversations.models.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsModelsModelIdQueryKey(
  params: Parameters<typeof client.conversations.models>[0],
) {
  return ['conversations', '/conversations/models/{modelId}', params] as const
}

export function getConversationsModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.models>[0],
  options?: Parameters<ReturnType<typeof client.conversations.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsModelsModelIdQueryKey>
  >({
    queryKey: getConversationsModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversationsModelsModelIdMutationKey() {
  return ['conversations', '/conversations/models/{modelId}', 'PUT'] as const
}

export function getPutConversationsModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.models>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.models>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.models>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.models(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.models>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.models>['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.models>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsModelsModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversationsModelsModelIdMutationKey() {
  return ['conversations', '/conversations/models/{modelId}', 'DELETE'] as const
}

export function getDeleteConversationsModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsModelsModelIdMutationOptions<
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

export function getKeysQueryKey() {
  return ['keys', '/keys'] as const
}

export function getKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysQueryKey>
  >({
    queryKey: getKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysMutationKey() {
  return ['keys', '/keys', 'POST'] as const
}

export function getPostKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.keys.post>[0]
          options?: Parameters<typeof client.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysKeyIdQueryKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{keyId}', params] as const
}

export function getKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysKeyIdQueryKey>
  >({
    queryKey: getKeysKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteKeysKeyIdMutationKey() {
  return ['keys', '/keys/{keyId}', 'DELETE'] as const
}

export function getDeleteKeysKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeysKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAliasesQueryKey() {
  return ['aliases', '/aliases'] as const
}

export function getAliasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(options?: Parameters<typeof client.aliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAliasesQueryKey>
  >({
    queryKey: getAliasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAliasesAliasNameQueryKey(params: Parameters<typeof client.aliases>[0]) {
  return ['aliases', '/aliases/{aliasName}', params] as const
}

export function getAliasesAliasNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: Parameters<ReturnType<typeof client.aliases>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAliasesAliasNameQueryKey>
  >({
    queryKey: getAliasesAliasNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .aliases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAliasesAliasName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAliasesAliasNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAliasesAliasName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesAliasNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAliasesAliasNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAliasesAliasNameMutationKey() {
  return ['aliases', '/aliases/{aliasName}', 'PUT'] as const
}

export function getPutAliasesAliasNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aliases>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.aliases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.aliases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.aliases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.aliases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAliasesAliasNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAliasesAliasNameMutationKey() {
  return ['aliases', '/aliases/{aliasName}', 'DELETE'] as const
}

export function getDeleteAliasesAliasNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.aliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesAliasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aliases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.aliases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAliasesAliasNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDebugQueryKey() {
  return ['debug', '/debug'] as const
}

export function getDebugQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugQueryKey>
  >({
    queryKey: getDebugQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebug<
  TData = Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebug<
  TData = Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getOperationsSchemaChangesQueryKey() {
  return ['operations', '/operations/schema_changes'] as const
}

export function getOperationsSchemaChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.schema_changes.get>>['error'], null>,
>(options?: Parameters<typeof client.operations.schema_changes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsSchemaChangesQueryKey>
  >({
    queryKey: getOperationsSchemaChangesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations.schema_changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperationsSchemaChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.schema_changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsSchemaChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operations.schema_changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperationsSchemaChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperationsSchemaChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.schema_changes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsSchemaChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operations.schema_changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperationsSchemaChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOperationsSnapshotMutationKey() {
  return ['operations', '/operations/snapshot', 'POST'] as const
}

export function getPostOperationsSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.snapshot.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operations.snapshot.post>[0]
      options: Parameters<typeof client.operations.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationsSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationsSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operations.snapshot.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.operations.snapshot.post>[0]
          options: Parameters<typeof client.operations.snapshot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperationsSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOperationsVoteMutationKey() {
  return ['operations', '/operations/vote', 'POST'] as const
}

export function getPostOperationsVoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.vote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.vote.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operations.vote.post>[0]
      options?: Parameters<typeof client.operations.vote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationsVoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.vote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationsVote<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.vote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.operations.vote.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.operations.vote.post>[0]
          options?: Parameters<typeof client.operations.vote.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperationsVoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOperationsCacheClearMutationKey() {
  return ['operations', '/operations/cache/clear', 'POST'] as const
}

export function getPostOperationsCacheClearMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.cache.clear.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.operations.cache.clear.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.operations.cache.clear.post>[0]
      options?: Parameters<typeof client.operations.cache.clear.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationsCacheClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.cache.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationsCacheClear<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.cache.clear.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operations.cache.clear.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.operations.cache.clear.post>[0]
          options?: Parameters<typeof client.operations.cache.clear.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperationsCacheClearMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOperationsDbCompactMutationKey() {
  return ['operations', '/operations/db/compact', 'POST'] as const
}

export function getPostOperationsDbCompactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.db.compact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.db.compact.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operations.db.compact.post>[0]
      options?: Parameters<typeof client.operations.db.compact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationsDbCompactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.db.compact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationsDbCompact<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.db.compact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operations.db.compact.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.operations.db.compact.post>[0]
          options?: Parameters<typeof client.operations.db.compact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperationsDbCompactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConfigMutationKey() {
  return ['config', '/config', 'POST'] as const
}

export function getPostConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.post>[0]
      options?: Parameters<typeof client.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.config.post>[0]
          options?: Parameters<typeof client.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMultiSearchMutationKey() {
  return ['multi_search', '/multi_search', 'POST'] as const
}

export function getPostMultiSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.multi_search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.multi_search.post>[0]
      options: Parameters<typeof client.multi_search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultiSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.multi_search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMultiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.multi_search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.multi_search.post>[0]
          options: Parameters<typeof client.multi_search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMultiSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyticsEventsQueryKey(
  options: Parameters<typeof client.analytics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/events', keyArgs] as const
}

export function getAnalyticsEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(options: Parameters<typeof client.analytics.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsEventsQueryKey>
  >({
    queryKey: getAnalyticsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAnalyticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAnalyticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnalyticsEventsMutationKey() {
  return ['analytics', '/analytics/events', 'POST'] as const
}

export function getPostAnalyticsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.events.post>[0]
      options?: Parameters<typeof client.analytics.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.analytics.events.post>[0]
          options?: Parameters<typeof client.analytics.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnalyticsFlushMutationKey() {
  return ['analytics', '/analytics/flush', 'POST'] as const
}

export function getPostAnalyticsFlushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.flush.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.flush.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.analytics.flush.post>[0]
      options?: Parameters<typeof client.analytics.flush.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsFlushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.flush.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsFlush<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.flush.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.flush.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.analytics.flush.post>[0]
          options?: Parameters<typeof client.analytics.flush.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsFlushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyticsStatusQueryKey() {
  return ['analytics', '/analytics/status'] as const
}

export function getAnalyticsStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.status.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsStatusQueryKey>
  >({
    queryKey: getAnalyticsStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalyticsRulesQueryKey(
  options?: Parameters<typeof client.analytics.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/rules', keyArgs] as const
}

export function getAnalyticsRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsRulesQueryKey>
  >({
    queryKey: getAnalyticsRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsRules<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalyticsRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalyticsRules<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalyticsRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnalyticsRulesMutationKey() {
  return ['analytics', '/analytics/rules', 'POST'] as const
}

export function getPostAnalyticsRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analytics.rules.post>[0]
      options?: Parameters<typeof client.analytics.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyticsRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyticsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.rules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.analytics.rules.post>[0]
          options?: Parameters<typeof client.analytics.rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalyticsRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyticsRulesRuleNameQueryKey(
  params: Parameters<typeof client.analytics.rules>[0],
) {
  return ['analytics', '/analytics/rules/{ruleName}', params] as const
}

export function getAnalyticsRulesRuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.rules>[0],
  options?: Parameters<ReturnType<typeof client.analytics.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsRulesRuleNameQueryKey>
  >({
    queryKey: getAnalyticsRulesRuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnalyticsRulesRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsRulesRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnalyticsRulesRuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalyticsRulesRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsRulesRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalyticsRulesRuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAnalyticsRulesRuleNameMutationKey() {
  return ['analytics', '/analytics/rules/{ruleName}', 'PUT'] as const
}

export function getPutAnalyticsRulesRuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.analytics.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.analytics.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyticsRulesRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.rules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyticsRulesRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analytics.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.analytics.rules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.analytics.rules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnalyticsRulesRuleNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAnalyticsRulesRuleNameMutationKey() {
  return ['analytics', '/analytics/rules/{ruleName}', 'DELETE'] as const
}

export function getDeleteAnalyticsRulesRuleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.analytics.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.analytics.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.analytics.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalyticsRulesRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analytics.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalyticsRulesRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analytics.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.analytics.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.analytics.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnalyticsRulesRuleNameMutationOptions<TError, TOnMutateResult>(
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

export function getMetricsJsonQueryKey() {
  return ['metrics.json', '/metrics.json'] as const
}

export function getMetricsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metrics.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['metrics.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['metrics.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsJsonQueryKey>
  >({
    queryKey: getMetricsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metrics.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metrics.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metrics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metrics.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metrics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsJsonQueryKey() {
  return ['stats.json', '/stats.json'] as const
}

export function getStatsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stats.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['stats.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['stats.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsJsonQueryKey>
  >({
    queryKey: getStatsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stats.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stats.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['stats.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stats.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stats.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['stats.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stats.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStopwordsQueryKey() {
  return ['stopwords', '/stopwords'] as const
}

export function getStopwordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopwords.get>>['error'], null>,
>(options?: Parameters<typeof client.stopwords.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopwordsQueryKey>
  >({
    queryKey: getStopwordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stopwords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStopwords<
  TData = Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopwords.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStopwordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStopwordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStopwords<
  TData = Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopwords.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStopwordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStopwordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStopwordsSetIdQueryKey(params: Parameters<typeof client.stopwords>[0]) {
  return ['stopwords', '/stopwords/{setId}', params] as const
}

export function getStopwordsSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stopwords>[0],
  options?: Parameters<ReturnType<typeof client.stopwords>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopwordsSetIdQueryKey>
  >({
    queryKey: getStopwordsSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stopwords(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStopwordsSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stopwords>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStopwordsSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stopwords>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStopwordsSetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStopwordsSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stopwords>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStopwordsSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stopwords>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStopwordsSetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStopwordsSetIdMutationKey() {
  return ['stopwords', '/stopwords/{setId}', 'PUT'] as const
}

export function getPutStopwordsSetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stopwords>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stopwords>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stopwords>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStopwordsSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stopwords(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStopwordsSetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stopwords>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stopwords>['put']>[0]
          options?: Parameters<ReturnType<typeof client.stopwords>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStopwordsSetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStopwordsSetIdMutationKey() {
  return ['stopwords', '/stopwords/{setId}', 'DELETE'] as const
}

export function getDeleteStopwordsSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stopwords>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stopwords>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stopwords>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.stopwords>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStopwordsSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stopwords(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStopwordsSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stopwords>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stopwords>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stopwords>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.stopwords>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStopwordsSetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPresetsQueryKey() {
  return ['presets', '/presets'] as const
}

export function getPresetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(options?: Parameters<typeof client.presets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresetsQueryKey>
  >({
    queryKey: getPresetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPresetsPresetIdQueryKey(params: Parameters<typeof client.presets>[0]) {
  return ['presets', '/presets/{presetId}', params] as const
}

export function getPresetsPresetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: Parameters<ReturnType<typeof client.presets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresetsPresetIdQueryKey>
  >({
    queryKey: getPresetsPresetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .presets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsPresetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPresetsPresetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsPresetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPresetsPresetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPresetsPresetIdMutationKey() {
  return ['presets', '/presets/{presetId}', 'PUT'] as const
}

export function getPutPresetsPresetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.presets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.presets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.presets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.presets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.presets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPresetsPresetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePresetsPresetIdMutationKey() {
  return ['presets', '/presets/{presetId}', 'DELETE'] as const
}

export function getDeletePresetsPresetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.presets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.presets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.presets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePresetsPresetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.presets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.presets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePresetsPresetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStemmingDictionariesQueryKey() {
  return ['stemming', '/stemming/dictionaries'] as const
}

export function getStemmingDictionariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stemming.dictionaries.get>>['error'], null>,
>(options?: Parameters<typeof client.stemming.dictionaries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stemming.dictionaries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStemmingDictionariesQueryKey>
  >({
    queryKey: getStemmingDictionariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stemming.dictionaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStemmingDictionaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stemming.dictionaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStemmingDictionariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stemming.dictionaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStemmingDictionariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStemmingDictionaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stemming.dictionaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStemmingDictionariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stemming.dictionaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStemmingDictionariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStemmingDictionariesDictionaryIdQueryKey(
  params: Parameters<typeof client.stemming.dictionaries>[0],
) {
  return ['stemming', '/stemming/dictionaries/{dictionaryId}', params] as const
}

export function getStemmingDictionariesDictionaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stemming.dictionaries>[0],
  options?: Parameters<ReturnType<typeof client.stemming.dictionaries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStemmingDictionariesDictionaryIdQueryKey>
  >({
    queryKey: getStemmingDictionariesDictionaryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stemming
        .dictionaries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStemmingDictionariesDictionaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stemming.dictionaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStemmingDictionariesDictionaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stemming.dictionaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStemmingDictionariesDictionaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStemmingDictionariesDictionaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stemming.dictionaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStemmingDictionariesDictionaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stemming.dictionaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStemmingDictionariesDictionaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStemmingDictionariesImportMutationKey() {
  return ['stemming', '/stemming/dictionaries/import', 'POST'] as const
}

export function getPostStemmingDictionariesImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stemming.dictionaries.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stemming.dictionaries.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stemming.dictionaries.import.post>[0]
      options: Parameters<typeof client.stemming.dictionaries.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStemmingDictionariesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stemming.dictionaries.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStemmingDictionariesImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stemming.dictionaries.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.stemming.dictionaries.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.stemming.dictionaries.import.post>[0]
          options: Parameters<typeof client.stemming.dictionaries.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStemmingDictionariesImportMutationOptions<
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

export function getNlSearchModelsQueryKey() {
  return ['nl_search_models', '/nl_search_models'] as const
}

export function getNlSearchModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.get>>['error'], null>,
>(options?: Parameters<typeof client.nl_search_models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNlSearchModelsQueryKey>
  >({
    queryKey: getNlSearchModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nl_search_models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNlSearchModels<
  TData = Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNlSearchModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nl_search_models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNlSearchModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNlSearchModels<
  TData = Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNlSearchModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nl_search_models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNlSearchModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNlSearchModelsMutationKey() {
  return ['nl_search_models', '/nl_search_models', 'POST'] as const
}

export function getPostNlSearchModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nl_search_models.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nl_search_models.post>[0]
      options?: Parameters<typeof client.nl_search_models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNlSearchModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nl_search_models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNlSearchModels<
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.nl_search_models.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.nl_search_models.post>[0]
          options?: Parameters<typeof client.nl_search_models.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNlSearchModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNlSearchModelsModelIdQueryKey(
  params: Parameters<typeof client.nl_search_models>[0],
) {
  return ['nl_search_models', '/nl_search_models/{modelId}', params] as const
}

export function getNlSearchModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nl_search_models>[0],
  options?: Parameters<ReturnType<typeof client.nl_search_models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNlSearchModelsModelIdQueryKey>
  >({
    queryKey: getNlSearchModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nl_search_models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNlSearchModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nl_search_models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNlSearchModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nl_search_models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNlSearchModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNlSearchModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nl_search_models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNlSearchModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nl_search_models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNlSearchModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNlSearchModelsModelIdMutationKey() {
  return ['nl_search_models', '/nl_search_models/{modelId}', 'PUT'] as const
}

export function getPutNlSearchModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nl_search_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nl_search_models>['put']>[0]
      options?: Parameters<ReturnType<typeof client.nl_search_models>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNlSearchModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nl_search_models(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNlSearchModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nl_search_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.nl_search_models>['put']>[0]
          options?: Parameters<ReturnType<typeof client.nl_search_models>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNlSearchModelsModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNlSearchModelsModelIdMutationKey() {
  return ['nl_search_models', '/nl_search_models/{modelId}', 'DELETE'] as const
}

export function getDeleteNlSearchModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nl_search_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nl_search_models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.nl_search_models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNlSearchModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nl_search_models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNlSearchModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nl_search_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.nl_search_models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.nl_search_models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNlSearchModelsModelIdMutationOptions<TError, TOnMutateResult>(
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
