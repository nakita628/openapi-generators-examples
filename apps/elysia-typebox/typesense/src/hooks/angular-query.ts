import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteCollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCollectionsCollectionNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionNameDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionNameDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCollectionsCollectionNameDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCollectionsCollectionNameDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCollectionsCollectionNameDocumentsSearch<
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
  params: () => Parameters<typeof client.collections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCollectionsCollectionNameDocumentsSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectSynonymSets<
  TData = Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.synonym_sets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.synonym_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSynonymSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.synonym_sets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSynonymSetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSynonymSetsSynonymSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSynonymSetsSynonymSetNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutSynonymSetsSynonymSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSynonymSetsSynonymSetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteSynonymSetsSynonymSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSynonymSetsSynonymSetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSynonymSetsSynonymSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.synonym_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSynonymSetsSynonymSetNameItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSynonymSetsSynonymSetNameItemsItemId<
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
  params: () => Parameters<typeof client.synonym_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSynonymSetsSynonymSetNameItemsItemIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutSynonymSetsSynonymSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteSynonymSetsSynonymSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.synonym_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.synonym_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.synonym_sets>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSynonymSetsSynonymSetNameItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCurationSets<
  TData = Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curation_sets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.curation_sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.curation_sets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCurationSetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCurationSetsCurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCurationSetsCurationSetNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutCurationSetsCurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCurationSetsCurationSetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteCurationSetsCurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCurationSetsCurationSetNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCurationSetsCurationSetNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curation_sets>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCurationSetsCurationSetNameItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCurationSetsCurationSetNameItemsItemId<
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
  params: () => Parameters<typeof client.curation_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCurationSetsCurationSetNameItemsItemIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutCurationSetsCurationSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCurationSetsCurationSetNameItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteCurationSetsCurationSetNameItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.curation_sets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.curation_sets>[0],
  params2: () => Parameters<ReturnType<typeof client.curation_sets>['items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCurationSetsCurationSetNameItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCollectionsCollectionNameDocumentsExport<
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
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionNameDocumentsExportQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionNameDocumentsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['documents']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionNameDocumentsImportMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCollectionsCollectionNameDocumentsDocumentId<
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
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionNameDocumentsDocumentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectDeleteCollectionsCollectionNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCollectionsCollectionNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCollectionsCollectionNameDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectConversationsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostConversationsModels<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsModelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectConversationsModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations.models>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsModelsModelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutConversationsModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.models>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsModelsModelIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteConversationsModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.models>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsModelsModelIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysKeyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteKeysKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKeysKeyIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAliasesAliasName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.aliases>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAliasesAliasNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectPutAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.aliases>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAliasesAliasNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteAliasesAliasName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.aliases>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAliasesAliasNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDebug<
  TData = Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDebugQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectOperationsSchemaChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.operations.schema_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.schema_changes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOperationsSchemaChangesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostOperationsSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOperationsSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostOperationsVote<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.vote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOperationsVoteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostOperationsCacheClear<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.cache.clear.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOperationsCacheClearMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostOperationsDbCompact<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.db.compact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOperationsDbCompactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostMultiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMultiSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAnalyticsEvents<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.analytics.events.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAnalyticsEventsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAnalyticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalyticsEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAnalyticsFlush<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.flush.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalyticsFlushMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAnalyticsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAnalyticsRules<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.rules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsRulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAnalyticsRules<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalyticsRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAnalyticsRulesRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analytics.rules>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalyticsRulesRuleNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutAnalyticsRulesRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analytics.rules>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAnalyticsRulesRuleNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteAnalyticsRulesRuleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analytics.rules>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAnalyticsRulesRuleNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectMetricsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metrics.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStatsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stats.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stats.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['stats.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stats.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStopwords<
  TData = Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopwords.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stopwords.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStopwordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopwords.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopwordsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStopwordsSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stopwords>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopwordsSetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectPutStopwordsSetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stopwords>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stopwords>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutStopwordsSetIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteStopwordsSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stopwords>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stopwords>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteStopwordsSetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPresetsPresetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.presets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPresetsPresetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectPutPresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.presets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPresetsPresetIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeletePresetsPresetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.presets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePresetsPresetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectStemmingDictionaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.stemming.dictionaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stemming.dictionaries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStemmingDictionariesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStemmingDictionariesDictionaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stemming.dictionaries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stemming.dictionaries>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStemmingDictionariesDictionaryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostStemmingDictionariesImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stemming.dictionaries.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStemmingDictionariesImportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectNlSearchModels<
  TData = Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nl_search_models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNlSearchModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nl_search_models.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNlSearchModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostNlSearchModels<
  TError = Exclude<Awaited<ReturnType<typeof client.nl_search_models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNlSearchModelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectNlSearchModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nl_search_models>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNlSearchModelsModelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutNlSearchModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nl_search_models>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNlSearchModelsModelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteNlSearchModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nl_search_models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nl_search_models>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNlSearchModelsModelIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
