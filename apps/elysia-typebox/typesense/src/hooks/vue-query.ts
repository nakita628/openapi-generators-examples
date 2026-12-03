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

export function getCollectionsQueryOptions(options?: Parameters<typeof client.collections.get>[0]) {
  return {
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.collections.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collections.post>[0]
            options?: Parameters<typeof client.collections.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionName}', toValue(params)] as const
}

export function getCollectionsCollectionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client.collections(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client.collections(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client
        .collections(toValue(params))
        .documents.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client
        .collections(toValue(params))
        .documents.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client
        .collections(toValue(params))
        .documents.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collections',
    '/collections/{collectionName}/documents/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCollectionsCollectionNameDocumentsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['documents']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionNameDocumentsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .documents.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['documents']['search']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionNameDocumentsSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionNameDocumentsSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .documents.search.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSynonymSetsQueryKey() {
  return ['synonym_sets', '/synonym_sets'] as const
}

export function getSynonymSetsQueryOptions(
  options?: Parameters<typeof client.synonym_sets.get>[0],
) {
  return {
    queryKey: getSynonymSetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.synonym_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSynonymSets<
  TData = Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.synonym_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
          ReturnType<typeof getSynonymSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.synonym_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSynonymSetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.synonym_sets.get({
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

export function getSynonymSetsSynonymSetNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
) {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}', toValue(params)] as const
}

export function getSynonymSetsSynonymSetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.synonym_sets>['get']>[0],
) {
  return {
    queryKey: computed(() => getSynonymSetsSynonymSetNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .synonym_sets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSynonymSetsSynonymSetNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSynonymSetsSynonymSetNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .synonym_sets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>) {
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
      const { data, error } = await client.synonym_sets(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>) {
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
      const { data, error } = await client.synonym_sets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
) {
  return ['synonym_sets', '/synonym_sets/{synonymSetName}/items', toValue(params)] as const
}

export function getSynonymSetsSynonymSetNameItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.synonym_sets>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getSynonymSetsSynonymSetNameItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .synonym_sets(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSynonymSetsSynonymSetNameItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSynonymSetsSynonymSetNameItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .synonym_sets(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSynonymSetsSynonymSetNameItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
) {
  return [
    'synonym_sets',
    '/synonym_sets/{synonymSetName}/items/{itemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSynonymSetsSynonymSetNameItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSynonymSetsSynonymSetNameItemsItemIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .synonym_sets(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSynonymSetsSynonymSetNameItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSynonymSetsSynonymSetNameItemsItemIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .synonym_sets(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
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
      const { data, error } = await client
        .synonym_sets(toValue(params))
        .items(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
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
      const { data, error } = await client
        .synonym_sets(toValue(params))
        .items(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.synonym_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.synonym_sets>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCurationSetsQueryOptions(
  options?: Parameters<typeof client.curation_sets.get>[0],
) {
  return {
    queryKey: getCurationSetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.curation_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCurationSets<
  TData = Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curation_sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
          ReturnType<typeof getCurationSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.curation_sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurationSetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.curation_sets.get({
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

export function getCurationSetsCurationSetNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
) {
  return ['curation_sets', '/curation_sets/{curationSetName}', toValue(params)] as const
}

export function getCurationSetsCurationSetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.curation_sets>['get']>[0],
) {
  return {
    queryKey: computed(() => getCurationSetsCurationSetNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .curation_sets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCurationSetsCurationSetNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCurationSetsCurationSetNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .curation_sets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>) {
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
      const { data, error } = await client.curation_sets(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>) {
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
      const { data, error } = await client.curation_sets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
) {
  return ['curation_sets', '/curation_sets/{curationSetName}/items', toValue(params)] as const
}

export function getCurationSetsCurationSetNameItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.curation_sets>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getCurationSetsCurationSetNameItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .curation_sets(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCurationSetsCurationSetNameItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCurationSetsCurationSetNameItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .curation_sets(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCurationSetsCurationSetNameItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
) {
  return [
    'curation_sets',
    '/curation_sets/{curationSetName}/items/{itemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCurationSetsCurationSetNameItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCurationSetsCurationSetNameItemsItemIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .curation_sets(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCurationSetsCurationSetNameItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCurationSetsCurationSetNameItemsItemIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .curation_sets(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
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
      const { data, error } = await client
        .curation_sets(toValue(params))
        .items(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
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
        .curation_sets(toValue(params))
        .items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.curation_sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.curation_sets>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collections',
    '/collections/{collectionName}/documents/export',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCollectionsCollectionNameDocumentsExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['documents']['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionNameDocumentsExportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .documents.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['documents']['export']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionNameDocumentsExportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionNameDocumentsExportQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .documents.export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
      const { data, error } = await client
        .collections(toValue(params))
        .documents.import.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.collections>['documents']['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collections>['documents']['import']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'collections',
    '/collections/{collectionName}/documents/{documentId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCollectionsCollectionNameDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionNameDocumentsDocumentIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionNameDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionNameDocumentsDocumentIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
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
        .collections(toValue(params))
        .documents(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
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
        .collections(toValue(params))
        .documents(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getConversationsModelsQueryOptions(
  options?: Parameters<typeof client.conversations.models.get>[0],
) {
  return {
    queryKey: getConversationsModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.models.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.models.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>,
) {
  return ['conversations', '/conversations/models/{modelId}', toValue(params)] as const
}

export function getConversationsModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsModelsModelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsModelsModelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>) {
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
      const { data, error } = await client.conversations.models(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>) {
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
      const { data, error } = await client.conversations
        .models(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getKeysQueryOptions(options?: Parameters<typeof client.keys.get>[0]) {
  return {
    queryKey: getKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.keys.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.keys.post>[0]
            options?: Parameters<typeof client.keys.post>[1]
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

export function getKeysKeyIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>) {
  return ['keys', '/keys/{keyId}', toValue(params)] as const
}

export function getKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeysKeyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeysKeyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteKeysKeyIdMutationKey() {
  return ['keys', '/keys/{keyId}', 'DELETE'] as const
}

export function getDeleteKeysKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>) {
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
      const { data, error } = await client.keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAliasesQueryOptions(options?: Parameters<typeof client.aliases.get>[0]) {
  return {
    queryKey: getAliasesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
          ReturnType<typeof getAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.get({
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

export function getAliasesAliasNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
) {
  return ['aliases', '/aliases/{aliasName}', toValue(params)] as const
}

export function getAliasesAliasNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: Parameters<ReturnType<typeof client.aliases>['get']>[0],
) {
  return {
    queryKey: computed(() => getAliasesAliasNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .aliases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesAliasName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesAliasNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAliasesAliasNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .aliases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAliasesAliasNameMutationKey() {
  return ['aliases', '/aliases/{aliasName}', 'PUT'] as const
}

export function getPutAliasesAliasNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>) {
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
      const { data, error } = await client.aliases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>) {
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
      const { data, error } = await client.aliases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDebugQueryOptions(options?: Parameters<typeof client.debug.get>[0]) {
  return {
    queryKey: getDebugQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDebug<
  TData = Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
          ReturnType<typeof getDebugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.get({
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getOperationsSchemaChangesQueryKey() {
  return ['operations', '/operations/schema_changes'] as const
}

export function getOperationsSchemaChangesQueryOptions(
  options?: Parameters<typeof client.operations.schema_changes.get>[0],
) {
  return {
    queryKey: getOperationsSchemaChangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations.schema_changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsSchemaChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operations.schema_changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationsSchemaChangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations.schema_changes.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.operations.vote.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.operations.vote.post>[0]
            options?: Parameters<typeof client.operations.vote.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.post>[0]
            options?: Parameters<typeof client.config.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.multi_search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.multi_search.post>[0]
            options: Parameters<typeof client.multi_search.post>[1]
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

export function getAnalyticsEventsQueryOptions(
  options: Parameters<typeof client.analytics.events.get>[0],
) {
  return {
    queryKey: getAnalyticsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.events.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.events.post>[0]
            options?: Parameters<typeof client.analytics.events.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.flush.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.analytics.flush.post>[0]
            options?: Parameters<typeof client.analytics.flush.post>[1]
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

export function getAnalyticsStatusQueryOptions(
  options?: Parameters<typeof client.analytics.status.get>[0],
) {
  return {
    queryKey: getAnalyticsStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.status.get({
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

export function getAnalyticsRulesQueryKey(
  options?: Parameters<typeof client.analytics.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/rules', keyArgs] as const
}

export function getAnalyticsRulesQueryOptions(
  options?: Parameters<typeof client.analytics.rules.get>[0],
) {
  return {
    queryKey: getAnalyticsRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsRules<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.rules.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.analytics.rules.post>[0]
            options?: Parameters<typeof client.analytics.rules.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>,
) {
  return ['analytics', '/analytics/rules/{ruleName}', toValue(params)] as const
}

export function getAnalyticsRulesRuleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsRulesRuleNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsRulesRuleNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnalyticsRulesRuleNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>) {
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
      const { data, error } = await client.analytics.rules(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>) {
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
      const { data, error } = await client.analytics.rules(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMetricsJsonQueryOptions(
  options?: Parameters<(typeof client)['metrics.json']['get']>[0],
) {
  return {
    queryKey: getMetricsJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['metrics.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metrics.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['metrics.json'].get({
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

export function getStatsJsonQueryKey() {
  return ['stats.json', '/stats.json'] as const
}

export function getStatsJsonQueryOptions(
  options?: Parameters<(typeof client)['stats.json']['get']>[0],
) {
  return {
    queryKey: getStatsJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['stats.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stats.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['stats.json'].get({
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

export function getStopwordsQueryKey() {
  return ['stopwords', '/stopwords'] as const
}

export function getStopwordsQueryOptions(options?: Parameters<typeof client.stopwords.get>[0]) {
  return {
    queryKey: getStopwordsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stopwords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopwords<
  TData = Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopwords.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
          ReturnType<typeof getStopwordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopwordsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stopwords.get({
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

export function getStopwordsSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>,
) {
  return ['stopwords', '/stopwords/{setId}', toValue(params)] as const
}

export function getStopwordsSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>,
  options?: Parameters<ReturnType<typeof client.stopwords>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopwordsSetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stopwords(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopwordsSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopwordsSetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stopwords>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopwordsSetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stopwords(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStopwordsSetIdMutationKey() {
  return ['stopwords', '/stopwords/{setId}', 'PUT'] as const
}

export function getPutStopwordsSetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>) {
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
      const { data, error } = await client.stopwords(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStopwordsSetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>) {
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
      const { data, error } = await client.stopwords(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stopwords>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPresetsQueryOptions(options?: Parameters<typeof client.presets.get>[0]) {
  return {
    queryKey: getPresetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
          ReturnType<typeof getPresetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presets.get({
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

export function getPresetsPresetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>,
) {
  return ['presets', '/presets/{presetId}', toValue(params)] as const
}

export function getPresetsPresetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>,
  options?: Parameters<ReturnType<typeof client.presets>['get']>[0],
) {
  return {
    queryKey: computed(() => getPresetsPresetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .presets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresetsPresetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPresetsPresetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .presets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPresetsPresetIdMutationKey() {
  return ['presets', '/presets/{presetId}', 'PUT'] as const
}

export function getPutPresetsPresetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>) {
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
      const { data, error } = await client.presets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>) {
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
      const { data, error } = await client.presets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.presets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getStemmingDictionariesQueryOptions(
  options?: Parameters<typeof client.stemming.dictionaries.get>[0],
) {
  return {
    queryKey: getStemmingDictionariesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stemming.dictionaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStemmingDictionariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stemming.dictionaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStemmingDictionariesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stemming.dictionaries.get({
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

export function getStemmingDictionariesDictionaryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stemming.dictionaries>[0]>,
) {
  return ['stemming', '/stemming/dictionaries/{dictionaryId}', toValue(params)] as const
}

export function getStemmingDictionariesDictionaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stemming.dictionaries>[0]>,
  options?: Parameters<ReturnType<typeof client.stemming.dictionaries>['get']>[0],
) {
  return {
    queryKey: computed(() => getStemmingDictionariesDictionaryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stemming
        .dictionaries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stemming.dictionaries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStemmingDictionariesDictionaryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStemmingDictionariesDictionaryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stemming
          .dictionaries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getNlSearchModelsQueryOptions(
  options?: Parameters<typeof client.nl_search_models.get>[0],
) {
  return {
    queryKey: getNlSearchModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nl_search_models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNlSearchModels<
  TData = Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
          ReturnType<typeof getNlSearchModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nl_search_models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNlSearchModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nl_search_models.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nl_search_models.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.nl_search_models.post>[0]
            options?: Parameters<typeof client.nl_search_models.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>,
) {
  return ['nl_search_models', '/nl_search_models/{modelId}', toValue(params)] as const
}

export function getNlSearchModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>,
  options?: Parameters<ReturnType<typeof client.nl_search_models>['get']>[0],
) {
  return {
    queryKey: computed(() => getNlSearchModelsModelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nl_search_models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNlSearchModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNlSearchModelsModelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nl_search_models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>) {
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
      const { data, error } = await client.nl_search_models(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>) {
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
      const { data, error } = await client.nl_search_models(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.nl_search_models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
