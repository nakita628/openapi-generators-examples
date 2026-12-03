import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getAddonsKey() {
  return ['addons'] as const
}

export function getCitationsKey() {
  return ['citations'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getDraftRegistrationsKey() {
  return ['draft_registrations'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getInstitutionsKey() {
  return ['institutions'] as const
}

export function getLicenseKey() {
  return ['license'] as const
}

export function getLicensesKey() {
  return ['licenses'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getNodesKey() {
  return ['nodes'] as const
}

export function getPreprintProvidersKey() {
  return ['preprint_providers'] as const
}

export function getPreprintsKey() {
  return ['preprints'] as const
}

export function getRegistrationsKey() {
  return ['registrations'] as const
}

export function getSchemaResponsesKey() {
  return ['schema_responses'] as const
}

export function getSchemasKey() {
  return ['schemas'] as const
}

export function getTaxonomiesKey() {
  return ['taxonomies'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getViewOnlyLinksKey() {
  return ['view_only_links'] as const
}

export function getWikisKey() {
  return ['wikis'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getActionsIndexQueryKey() {
  return ['actions', '/actions/'] as const
}

export function getActionsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIndexQueryKey>
  >({
    queryKey: getActionsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAddonsIndexQueryKey() {
  return ['addons', '/addons/'] as const
}

export function getAddonsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(options?: Parameters<typeof client.addons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddonsIndexQueryKey>
  >({
    queryKey: getAddonsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAddonsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddonsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCitationsStylesIndexQueryKey() {
  return ['citations', '/citations/styles/'] as const
}

export function getCitationsStylesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.citations.styles.get>>['error'], null>,
>(options?: Parameters<typeof client.citations.styles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCitationsStylesIndexQueryKey>
  >({
    queryKey: getCitationsStylesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.citations.styles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCitationsStylesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.citations.styles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCitationsStylesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.citations.styles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCitationsStylesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCitationsStylesStyleIdIndexQueryKey(
  params: Parameters<typeof client.citations.styles>[0],
) {
  return ['citations', '/citations/styles/{style_id}/', params] as const
}

export function getCitationsStylesStyleIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.citations.styles>[0],
  options?: Parameters<ReturnType<typeof client.citations.styles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCitationsStylesStyleIdIndexQueryKey>
  >({
    queryKey: getCitationsStylesStyleIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.citations
        .styles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCitationsStylesStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.citations.styles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCitationsStylesStyleIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.citations.styles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCitationsStylesStyleIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsIndexQueryKey() {
  return ['collections', '/collections/'] as const
}

export function getCollectionsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsIndexQueryKey>
  >({
    queryKey: getCollectionsIndexQueryKey(),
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

export function createCollectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCollectionsIndexMutationKey() {
  return ['collections', '/collections/', 'POST'] as const
}

export function getPostCollectionsIndexMutationOptions<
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
    mutationKey: getPostCollectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collections.post>[0]
            options?: Parameters<typeof client.collections.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/', params] as const
}

export function getCollectionsCollectionIdIndexQueryOptions<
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
    ReturnType<typeof getCollectionsCollectionIdIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdIndex<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCollectionsCollectionIdIndexMutationKey() {
  return ['collections', '/collections/{collection_id}/', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionIdIndexMutationOptions<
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
    mutationKey: getDeleteCollectionsCollectionIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollectionsCollectionIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdCollectedMetadataIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/collected_metadata/', params] as const
}

export function getCollectionsCollectionIdCollectedMetadataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCollectedMetadataIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdCollectedMetadataIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdCollectedMetadataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCollectedMetadataIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdCollectedMetadataIndexMutationKey() {
  return ['collections', '/collections/{collection_id}/collected_metadata/', 'POST'] as const
}

export function getPostCollectionsCollectionIdCollectedMetadataIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['collected_metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCollectedMetadataIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdCollectedMetadataIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['collected_metadata']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.collections>['collected_metadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCollectedMetadataIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey>
  >({
    queryKey: getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdCollectedMetadataCgmId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdCollectedMetadataCgmIdMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCollectedMetadataCgmIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdCollectedMetadataCgmId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCollectionsCollectionIdCollectedMetadataCgmIdMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}',
    'DELETE',
  ] as const
}

export function getDeleteCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionIdCollectedMetadataCgmIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollectionsCollectionIdCollectedMetadataCgmId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.collections>['collected_metadata']
    >['relationships']['subjects']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.collections>['collected_metadata']
          >['relationships']['subjects']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey
    >
  >({
    queryKey: getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .relationships.subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.collections>['collected_metadata']
                >['relationships']['subjects']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.collections>['collected_metadata']
      >['relationships']['subjects']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.collections>['collected_metadata']
          >['relationships']['subjects']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .relationships.subjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.collections>['collected_metadata']
        >['relationships']['subjects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.collections>['collected_metadata']
                >['relationships']['subjects']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.collections>['collected_metadata']
              >['relationships']['subjects']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.collections>['collected_metadata']
              >['relationships']['subjects']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}/subjects/',
    params,
    params2,
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .collected_metadata(params2)
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.collections>['collected_metadata']
                >['subjects']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdLinkedNodesQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/linked_nodes', params] as const
}

export function getCollectionsCollectionIdLinkedNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['linked_nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLinkedNodesQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLinkedNodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdLinkedNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdLinkedNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLinkedNodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/linked_nodes/relationships/',
    params,
  ] as const
}

export function getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<
    ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .linked_nodes.relationships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/linked_nodes/relationships/',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .linked_nodes.relationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/linked_nodes/relationships/',
    'DELETE',
  ] as const
}

export function getDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .linked_nodes.relationships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdLinkedPreprintsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/linked_preprints/', params] as const
}

export function getCollectionsCollectionIdLinkedPreprintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['linked_preprints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLinkedPreprintsIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLinkedPreprintsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .linked_preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdLinkedPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdLinkedPreprintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_preprints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLinkedPreprintsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/linked_registrations/', params] as const
}

export function getCollectionsCollectionIdLinkedRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['linked_registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .linked_registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdLinkedRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLinkedRegistrationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/linked_registrations/relationships/',
    params,
  ] as const
}

export function getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<
    ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey>
  >({
    queryKey: getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .linked_registrations.relationships.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.collections
                >['linked_registrations']['relationships']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/linked_registrations/relationships/',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .linked_registrations.relationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.collections
                >['linked_registrations']['relationships']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.collections>['linked_registrations']['relationships']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationKey() {
  return [
    'collections',
    '/collections/{collection_id}/linked_registrations/relationships/',
    'DELETE',
  ] as const
}

export function getDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(params)
        .linked_registrations.relationships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.collections
                >['linked_registrations']['relationships']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.collections
              >['linked_registrations']['relationships']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.collections
              >['linked_registrations']['relationships']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCommentsCommentIdIndexQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{comment_id}/', params] as const
}

export function getCommentsCommentIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsCommentIdIndexQueryKey>
  >({
    queryKey: getCommentsCommentIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCommentsCommentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsCommentIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommentsCommentIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutCommentsCommentIdIndexMutationKey() {
  return ['comments', '/comments/{comment_id}/', 'PUT'] as const
}

export function getPutCommentsCommentIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.comments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommentsCommentIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCommentsCommentIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.comments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCommentsCommentIdIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCommentsCommentIdIndexMutationKey() {
  return ['comments', '/comments/{comment_id}/', 'DELETE'] as const
}

export function getDeleteCommentsCommentIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsCommentIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCommentsCommentIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCommentsCommentIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDraftRegistrationsIndexQueryKey() {
  return ['draft_registrations', '/draft_registrations/'] as const
}

export function getDraftRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.draft_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.draft_registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.draft_registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.draft_registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.draft_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.draft_registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft_registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDraftRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDraftRegistrationsIndexMutationKey() {
  return ['draft_registrations', '/draft_registrations/', 'POST'] as const
}

export function getPostDraftRegistrationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.draft_registrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.draft_registrations.post>[0]
      options?: Parameters<typeof client.draft_registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDraftRegistrationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.draft_registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDraftRegistrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.draft_registrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.draft_registrations.post>[0]
            options?: Parameters<typeof client.draft_registrations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDraftRegistrationsIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDraftRegistrationsDraftIdIndexQueryKey(
  params: Parameters<typeof client.draft_registrations>[0],
) {
  return ['draft_registrations', '/draft_registrations/{draft_id}/', params] as const
}

export function getDraftRegistrationsDraftIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: Parameters<ReturnType<typeof client.draft_registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsDraftIdIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsDraftIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsDraftIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsDraftIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDraftRegistrationsDraftIdIndexMutationKey() {
  return ['draft_registrations', '/draft_registrations/{draft_id}/', 'DELETE'] as const
}

export function getDeleteDraftRegistrationsDraftIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.draft_registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.draft_registrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.draft_registrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDraftRegistrationsDraftIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.draft_registrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.draft_registrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.draft_registrations>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDraftRegistrationsDraftIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchDraftRegistrationsDraftIdIndexMutationKey() {
  return ['draft_registrations', '/draft_registrations/{draft_id}/', 'PATCH'] as const
}

export function getPatchDraftRegistrationsDraftIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.draft_registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.draft_registrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.draft_registrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDraftRegistrationsDraftIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.draft_registrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.draft_registrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.draft_registrations>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDraftRegistrationsDraftIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDraftRegistrationsDraftIdContributorsIndexQueryKey(
  params: Parameters<typeof client.draft_registrations>[0],
) {
  return ['draft_registrations', '/draft_registrations/{draft_id}/contributors/', params] as const
}

export function getDraftRegistrationsDraftIdContributorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsDraftIdContributorsIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsDraftIdContributorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsDraftIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsDraftIdContributorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDraftRegistrationsDraftIdContributorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDraftRegistrationsDraftIdContributorsIndexMutationKey() {
  return ['draft_registrations', '/draft_registrations/{draft_id}/contributors/', 'POST'] as const
}

export function getPostDraftRegistrationsDraftIdContributorsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.draft_registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDraftRegistrationsDraftIdContributorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDraftRegistrationsDraftIdContributorsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.draft_registrations>['contributors']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.draft_registrations>['contributors']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDraftRegistrationsDraftIdContributorsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey(
  params: Parameters<typeof client.draft_registrations>[0],
  params2: Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0],
) {
  return [
    'draft_registrations',
    '/draft_registrations/{draft_id}/contributors/{user_id}/',
    params,
    params2,
  ] as const
}

export function getDraftRegistrationsDraftIdContributorsUserIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  params2: Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .contributors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsDraftIdContributorsUserIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDraftRegistrationsDraftIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDraftRegistrationsDraftIdInstitutionsIndexQueryKey(
  params: Parameters<typeof client.draft_registrations>[0],
) {
  return ['draft_registrations', '/draft_registrations/{draft_id}/institutions/', params] as const
}

export function getDraftRegistrationsDraftIdInstitutionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: Parameters<ReturnType<typeof client.draft_registrations>['institutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsDraftIdInstitutionsIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsDraftIdInstitutionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsDraftIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsDraftIdInstitutionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['institutions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDraftRegistrationsDraftIdInstitutionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDraftRegistrationsDraftIdSubjectsIndexQueryKey(
  params: Parameters<typeof client.draft_registrations>[0],
) {
  return ['draft_registrations', '/draft_registrations/{draft_id}/subjects/', params] as const
}

export function getDraftRegistrationsDraftIdSubjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: Parameters<ReturnType<typeof client.draft_registrations>['subjects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDraftRegistrationsDraftIdSubjectsIndexQueryKey>
  >({
    queryKey: getDraftRegistrationsDraftIdSubjectsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .draft_registrations(params)
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDraftRegistrationsDraftIdSubjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.draft_registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDraftRegistrationsDraftIdSubjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['subjects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDraftRegistrationsDraftIdSubjectsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdIndexQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/', params] as const
}

export function getFilesFileIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdIndexQueryKey>
  >({
    queryKey: getFilesFileIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesFileIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchFilesFileIdIndexMutationKey() {
  return ['files', '/files/{file_id}/', 'PATCH'] as const
}

export function getPatchFilesFileIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFilesFileIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFilesFileIdIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdVersionsIndexQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/versions/', params] as const
}

export function getFilesFileIdVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdVersionsIndexQueryKey>
  >({
    queryKey: getFilesFileIdVersionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdVersionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFilesFileIdVersionsVersionIdIndexQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
) {
  return ['files', '/files/{file_id}/versions/{version_id}/', params, params2] as const
}

export function getFilesFileIdVersionsVersionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdVersionsVersionIdIndexQueryKey>
  >({
    queryKey: getFilesFileIdVersionsVersionIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdVersionsVersionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  params2: () => Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdVersionsVersionIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFilesFileIdVersionsVersionIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstitutionsIndexQueryKey() {
  return ['institutions', '/institutions/'] as const
}

export function getInstitutionsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get>>['error'], null>,
>(options?: Parameters<typeof client.institutions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsIndexQueryKey>
  >({
    queryKey: getInstitutionsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.institutions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInstitutionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInstitutionsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInstitutionsInstitutionIdIndexQueryKey(
  params: Parameters<typeof client.institutions>[0],
) {
  return ['institutions', '/institutions/{institution_id}/', params] as const
}

export function getInstitutionsInstitutionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options?: Parameters<ReturnType<typeof client.institutions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsInstitutionIdIndexQueryKey>
  >({
    queryKey: getInstitutionsInstitutionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .institutions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstitutionsInstitutionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.institutions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsInstitutionIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstitutionsInstitutionIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstitutionsInstitutionIdNodesIndexQueryKey(
  params: Parameters<typeof client.institutions>[0],
) {
  return ['institutions', '/institutions/{institution_id}/nodes/', params] as const
}

export function getInstitutionsInstitutionIdNodesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options?: Parameters<ReturnType<typeof client.institutions>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsInstitutionIdNodesIndexQueryKey>
  >({
    queryKey: getInstitutionsInstitutionIdNodesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .institutions(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstitutionsInstitutionIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.institutions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsInstitutionIdNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstitutionsInstitutionIdNodesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getInstitutionsInstitutionIdRegistrationsIndexQueryKey(
  params: Parameters<typeof client.institutions>[0],
) {
  return ['institutions', '/institutions/{institution_id}/registrations/', params] as const
}

export function getInstitutionsInstitutionIdRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options?: Parameters<ReturnType<typeof client.institutions>['registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsInstitutionIdRegistrationsIndexQueryKey>
  >({
    queryKey: getInstitutionsInstitutionIdRegistrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .institutions(params)
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstitutionsInstitutionIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.institutions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsInstitutionIdRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstitutionsInstitutionIdRegistrationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getInstitutionsInstitutionIdUsersIndexQueryKey(
  params: Parameters<typeof client.institutions>[0],
) {
  return ['institutions', '/institutions/{institution_id}/users/', params] as const
}

export function getInstitutionsInstitutionIdUsersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options?: Parameters<ReturnType<typeof client.institutions>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionsInstitutionIdUsersIndexQueryKey>
  >({
    queryKey: getInstitutionsInstitutionIdUsersIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .institutions(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInstitutionsInstitutionIdUsersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.institutions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInstitutionsInstitutionIdUsersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInstitutionsInstitutionIdUsersIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLicenseLicenseIdIndexQueryKey(params: Parameters<typeof client.license>[0]) {
  return ['license', '/license/{license_id}/', params] as const
}

export function getLicenseLicenseIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: Parameters<ReturnType<typeof client.license>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseLicenseIdIndexQueryKey>
  >({
    queryKey: getLicenseLicenseIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .license(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLicenseLicenseIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.license>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLicenseLicenseIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.license>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLicenseLicenseIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLicensesIndexQueryKey() {
  return ['licenses', '/licenses/'] as const
}

export function getLicensesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicensesIndexQueryKey>
  >({
    queryKey: getLicensesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLicensesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLicensesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLicensesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLogsLogIdIndexQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{log_id}/', params] as const
}

export function getLogsLogIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLogIdIndexQueryKey>
  >({
    queryKey: getLogsLogIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsLogIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsLogIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getNodesIndexQueryKey() {
  return ['nodes', '/nodes/'] as const
}

export function getNodesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesIndexQueryKey>
  >({
    queryKey: getNodesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNodesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNodesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNodesIndexMutationKey() {
  return ['nodes', '/nodes/', 'POST'] as const
}

export function getPostNodesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nodes.post>[0]
      options?: Parameters<typeof client.nodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.nodes.post>[0]
            options?: Parameters<typeof client.nodes.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/', params] as const
}

export function getNodesNodeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdIndexQueryKey>
  >({
    queryKey: getNodesNodeIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNodesNodeIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteNodesNodeIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/', 'DELETE'] as const
}

export function getDeleteNodesNodeIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodesNodeIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNodesNodeIdIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchNodesNodeIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/', 'PATCH'] as const
}

export function getPatchNodesNodeIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNodesNodeIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNodesNodeIdIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdAddonsIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/addons/', params] as const
}

export function getNodesNodeIdAddonsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['addons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdAddonsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdAddonsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdAddonsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdAddonsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['addons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdAddonsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdAddonsProviderIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
) {
  return ['nodes', '/nodes/{node_id}/addons/{provider}/', params, params2] as const
}

export function getNodesNodeIdAddonsProviderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdAddonsProviderIndexQueryKey>
  >({
    queryKey: getNodesNodeIdAddonsProviderIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .addons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdAddonsProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdAddonsProviderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdAddonsProviderIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchNodesNodeIdAddonsProviderIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/addons/{provider}/', 'PATCH'] as const
}

export function getPatchNodesNodeIdAddonsProviderIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNodesNodeIdAddonsProviderIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).addons(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNodesNodeIdAddonsProviderIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNodesNodeIdAddonsProviderIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdAddonsProviderFoldersIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
) {
  return ['nodes', '/nodes/{node_id}/addons/{provider}/folders/', params, params2] as const
}

export function getNodesNodeIdAddonsProviderFoldersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdAddonsProviderFoldersIndexQueryKey>
  >({
    queryKey: getNodesNodeIdAddonsProviderFoldersIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .addons(params2)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdAddonsProviderFoldersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdAddonsProviderFoldersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdAddonsProviderFoldersIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdChildrenIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/children/', params] as const
}

export function getNodesNodeIdChildrenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['children']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdChildrenIndexQueryKey>
  >({
    queryKey: getNodesNodeIdChildrenIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdChildrenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdChildrenIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['children']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdChildrenIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNodesNodeIdChildrenIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/children/', 'POST'] as const
}

export function getPostNodesNodeIdChildrenIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['children']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['children']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdChildrenIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).children.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeIdChildrenIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['children']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['children']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesNodeIdChildrenIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdCitationIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/citation/', params] as const
}

export function getNodesNodeIdCitationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['citation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdCitationIndexQueryKey>
  >({
    queryKey: getNodesNodeIdCitationIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .citation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdCitationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdCitationIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['citation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdCitationIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdCitationStyleIdIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['citation']>[0],
) {
  return ['nodes', '/nodes/{node_id}/citation/{style_id}/', params, params2] as const
}

export function getNodesNodeIdCitationStyleIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['citation']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdCitationStyleIdIndexQueryKey>
  >({
    queryKey: getNodesNodeIdCitationStyleIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .citation(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdCitationStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['citation']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdCitationStyleIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdCommentsIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/comments/', params] as const
}

export function getNodesNodeIdCommentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdCommentsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdCommentsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdCommentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdCommentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdCommentsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNodesNodeIdCommentsIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/comments/', 'POST'] as const
}

export function getPostNodesNodeIdCommentsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdCommentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeIdCommentsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['comments']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesNodeIdCommentsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdContributorsIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{node_id}/contributors/', params] as const
}

export function getNodesNodeIdContributorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['contributors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdContributorsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdContributorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdContributorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['contributors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdContributorsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNodesNodeIdContributorsIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/contributors/', 'POST'] as const
}

export function getPostNodesNodeIdContributorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['contributors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['contributors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdContributorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['contributors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['contributors']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesNodeIdContributorsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdContributorsUserIdIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
) {
  return ['nodes', '/nodes/{node_id}/contributors/{user_id}/', params, params2] as const
}

export function getNodesNodeIdContributorsUserIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdContributorsUserIdIndexQueryKey>
  >({
    queryKey: getNodesNodeIdContributorsUserIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .contributors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdContributorsUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdContributorsUserIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteNodesNodeIdContributorsUserIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/contributors/{user_id}/', 'DELETE'] as const
}

export function getDeleteNodesNodeIdContributorsUserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodesNodeIdContributorsUserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).contributors(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNodesNodeIdContributorsUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNodesNodeIdContributorsUserIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchNodesNodeIdContributorsUserIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/contributors/{user_id}/', 'PATCH'] as const
}

export function getPatchNodesNodeIdContributorsUserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNodesNodeIdContributorsUserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).contributors(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNodesNodeIdContributorsUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNodesNodeIdContributorsUserIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdDraftRegistrationsIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{node_id}/draft_registrations/', params] as const
}

export function getNodesNodeIdDraftRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdDraftRegistrationsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdDraftRegistrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .draft_registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdDraftRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdDraftRegistrationsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNodesNodeIdDraftRegistrationsIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/draft_registrations/', 'POST'] as const
}

export function getPostNodesNodeIdDraftRegistrationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdDraftRegistrationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).draft_registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeIdDraftRegistrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesNodeIdDraftRegistrationsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
) {
  return ['nodes', '/nodes/{node_id}/draft_registrations/{draft_id}/', params, params2] as const
}

export function getNodesNodeIdDraftRegistrationsDraftIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey>
  >({
    queryKey: getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .draft_registrations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdDraftRegistrationsDraftIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteNodesNodeIdDraftRegistrationsDraftIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/draft_registrations/{draft_id}/', 'DELETE'] as const
}

export function getDeleteNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodesNodeIdDraftRegistrationsDraftIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .nodes(params)
        .draft_registrations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNodesNodeIdDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchNodesNodeIdDraftRegistrationsDraftIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/draft_registrations/{draft_id}/', 'PATCH'] as const
}

export function getPatchNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNodesNodeIdDraftRegistrationsDraftIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .nodes(params)
        .draft_registrations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNodesNodeIdDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdFilesIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/files/', params] as const
}

export function getNodesNodeIdFilesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdFilesIndexQueryKey>
  >({
    queryKey: getNodesNodeIdFilesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdFilesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdFilesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdFilesProvidersProviderIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0],
) {
  return ['nodes', '/nodes/{node_id}/files/providers/{provider}/', params, params2] as const
}

export function getNodesNodeIdFilesProvidersProviderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdFilesProvidersProviderIndexQueryKey>
  >({
    queryKey: getNodesNodeIdFilesProvidersProviderIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .files.providers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdFilesProvidersProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdFilesProvidersProviderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdFilesProvidersProviderIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdFilesProviderIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
) {
  return ['nodes', '/nodes/{node_id}/files/{provider}/', params, params2] as const
}

export function getNodesNodeIdFilesProviderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdFilesProviderIndexQueryKey>
  >({
    queryKey: getNodesNodeIdFilesProviderIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdFilesProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdFilesProviderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdFilesProviderIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdFilesProviderPathIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0],
) {
  return ['nodes', '/nodes/{node_id}/files/{provider}/{path}/', params, params2, params3] as const
}

export function getNodesNodeIdFilesProviderPathIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdFilesProviderPathIndexQueryKey>
  >({
    queryKey: getNodesNodeIdFilesProviderPathIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .files(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdFilesProviderPathIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['files']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdFilesProviderPathIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdForksIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/forks/', params] as const
}

export function getNodesNodeIdForksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['forks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdForksIndexQueryKey>
  >({
    queryKey: getNodesNodeIdForksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdForksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdForksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['forks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdForksIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNodesNodeIdForksIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/forks/', 'POST'] as const
}

export function getPostNodesNodeIdForksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['forks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['forks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdForksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).forks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['forks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['forks']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNodesNodeIdForksIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIdIdentifiersIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/identifiers/', params] as const
}

export function getNodesNodeIdIdentifiersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['identifiers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdIdentifiersIndexQueryKey>
  >({
    queryKey: getNodesNodeIdIdentifiersIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .identifiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdIdentifiersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdIdentifiersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['identifiers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdIdentifiersIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdInstitutionsIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{node_id}/institutions/', params] as const
}

export function getNodesNodeIdInstitutionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['institutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdInstitutionsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdInstitutionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdInstitutionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['institutions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdInstitutionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdLinkedNodesIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/linked_nodes/', params] as const
}

export function getNodesNodeIdLinkedNodesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['linked_nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdLinkedNodesIndexQueryKey>
  >({
    queryKey: getNodesNodeIdLinkedNodesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdLinkedNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdLinkedNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['linked_nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdLinkedNodesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdLogsIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/logs/', params] as const
}

export function getNodesNodeIdLogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdLogsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdLogsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdLogsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdLogsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdPreprintsIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/preprints/', params] as const
}

export function getNodesNodeIdPreprintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['preprints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdPreprintsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdPreprintsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdPreprintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['preprints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdPreprintsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdRegistrationsIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{node_id}/registrations/', params] as const
}

export function getNodesNodeIdRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdRegistrationsIndexQueryKey>
  >({
    queryKey: getNodesNodeIdRegistrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdRegistrationsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdViewOnlyLinksIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{node_id}/view_only_links/', params] as const
}

export function getNodesNodeIdViewOnlyLinksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['view_only_links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdViewOnlyLinksIndexQueryKey>
  >({
    queryKey: getNodesNodeIdViewOnlyLinksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .view_only_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdViewOnlyLinksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdViewOnlyLinksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['view_only_links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdViewOnlyLinksIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0],
) {
  return ['nodes', '/nodes/{node_id}/view_only_links/{link_id}/', params, params2] as const
}

export function getNodesNodeIdViewOnlyLinksLinkIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey>
  >({
    queryKey: getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .view_only_links(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdViewOnlyLinksLinkIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  params2: () => Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNodesNodeIdWikisIndexQueryKey(params: Parameters<typeof client.nodes>[0]) {
  return ['nodes', '/nodes/{node_id}/wikis/', params] as const
}

export function getNodesNodeIdWikisIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['wikis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdWikisIndexQueryKey>
  >({
    queryKey: getNodesNodeIdWikisIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .wikis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIdWikisIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIdWikisIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['wikis']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIdWikisIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPreprintProvidersIndexQueryKey() {
  return ['preprint_providers', '/preprint_providers/'] as const
}

export function getPreprintProvidersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.preprint_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprint_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.preprint_providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.preprint_providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintProvidersIndexQueryKey>
  >({
    queryKey: getPreprintProvidersIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.preprint_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.preprint_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprint_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.preprint_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintProvidersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprint_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPreprintProvidersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPreprintProvidersPreprintProviderIdIndexQueryKey(
  params: Parameters<typeof client.preprint_providers>[0],
) {
  return ['preprint_providers', '/preprint_providers/{preprint_provider_id}/', params] as const
}

export function getPreprintProvidersPreprintProviderIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprint_providers>[0],
  options?: Parameters<ReturnType<typeof client.preprint_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintProvidersPreprintProviderIdIndexQueryKey>
  >({
    queryKey: getPreprintProvidersPreprintProviderIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprint_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintProvidersPreprintProviderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprint_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintProvidersPreprintProviderIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintProvidersPreprintProviderIdIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey(
  params: Parameters<typeof client.preprint_providers>[0],
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/licenses/',
    params,
  ] as const
}

export function getPreprintProvidersPreprintProviderIdLicensesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprint_providers>[0],
  options?: Parameters<ReturnType<typeof client.preprint_providers>['licenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey>
  >({
    queryKey: getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprint_providers(params)
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintProvidersPreprintProviderIdLicensesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprint_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['licenses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintProvidersPreprintProviderIdLicensesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey(
  params: Parameters<typeof client.preprint_providers>[0],
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/preprints/',
    params,
  ] as const
}

export function getPreprintProvidersPreprintProviderIdPreprintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprint_providers>[0],
  options?: Parameters<ReturnType<typeof client.preprint_providers>['preprints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey>
  >({
    queryKey: getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprint_providers(params)
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintProvidersPreprintProviderIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprint_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['preprints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintProvidersPreprintProviderIdPreprintsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey(
  params: Parameters<typeof client.preprint_providers>[0],
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/taxonomies/',
    params,
  ] as const
}

export function getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprint_providers>[0],
  options?: Parameters<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey>
  >({
    queryKey: getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprint_providers(params)
        .taxonomies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintProvidersPreprintProviderIdTaxonomiesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprint_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintsIndexQueryKey() {
  return ['preprints', '/preprints/'] as const
}

export function getPreprintsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.get>>['error'], null>,
>(options?: Parameters<typeof client.preprints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsIndexQueryKey>
  >({
    queryKey: getPreprintsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.preprints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPreprintsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPreprintsIndexMutationKey() {
  return ['preprints', '/preprints/', 'POST'] as const
}

export function getPostPreprintsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.preprints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.preprints.post>[0]
      options?: Parameters<typeof client.preprints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPreprintsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.preprints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPreprintsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.preprints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.preprints.post>[0]
            options?: Parameters<typeof client.preprints.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPreprintsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/', params] as const
}

export function getPreprintsPreprintIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: Parameters<ReturnType<typeof client.preprints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchPreprintsPreprintIdIndexMutationKey() {
  return ['preprints', '/preprints/{preprint_id}/', 'PATCH'] as const
}

export function getPatchPreprintsPreprintIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.preprints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.preprints>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.preprints>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPreprintsPreprintIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.preprints(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPreprintsPreprintIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.preprints>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.preprints>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPreprintsPreprintIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdBibliographicContributorsIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/bibliographic_contributors/', params] as const
}

export function getPreprintsPreprintIdBibliographicContributorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: Parameters<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdBibliographicContributorsIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdBibliographicContributorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .bibliographic_contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdBibliographicContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdBibliographicContributorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.preprints>['bibliographic_contributors']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdBibliographicContributorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdCitationIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/citation/', params] as const
}

export function getPreprintsPreprintIdCitationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: Parameters<ReturnType<typeof client.preprints>['citation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdCitationIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdCitationIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .citation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdCitationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdCitationIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['citation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdCitationIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdCitationStyleIdIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['citation']>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/citation/{style_id}/', params, params2] as const
}

export function getPreprintsPreprintIdCitationStyleIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['citation']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdCitationStyleIdIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdCitationStyleIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .citation(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdCitationStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprints>[0],
  params2: () => Parameters<ReturnType<typeof client.preprints>['citation']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdCitationStyleIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdContributorsIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/contributors/', params] as const
}

export function getPreprintsPreprintIdContributorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: Parameters<ReturnType<typeof client.preprints>['contributors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdContributorsIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdContributorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdContributorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['contributors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdContributorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPreprintsPreprintIdContributorsIndexMutationKey() {
  return ['preprints', '/preprints/{preprint_id}/contributors/', 'POST'] as const
}

export function getPostPreprintsPreprintIdContributorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.preprints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.preprints>['contributors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.preprints>['contributors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPreprintsPreprintIdContributorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.preprints(params).contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPreprintsPreprintIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.preprints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.preprints>['contributors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.preprints>['contributors']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPreprintsPreprintIdContributorsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPreprintsPreprintIdContributorsUserIdIndexQueryKey(
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['contributors']>[0],
) {
  return ['preprints', '/preprints/{preprint_id}/contributors/{user_id}/', params, params2] as const
}

export function getPreprintsPreprintIdContributorsUserIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['contributors']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreprintsPreprintIdContributorsUserIdIndexQueryKey>
  >({
    queryKey: getPreprintsPreprintIdContributorsUserIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preprints(params)
        .contributors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreprintsPreprintIdContributorsUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preprints>[0],
  params2: () => Parameters<ReturnType<typeof client.preprints>['contributors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreprintsPreprintIdContributorsUserIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreprintsPreprintIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsIndexQueryKey() {
  return ['registrations', '/registrations/'] as const
}

export function getRegistrationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsIndexQueryKey>
  >({
    queryKey: getRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRegistrationsRegistrationIdIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/', params] as const
}

export function getRegistrationsRegistrationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchRegistrationsRegistrationIdIndexMutationKey() {
  return ['registrations', '/registrations/{registration_id}/', 'PATCH'] as const
}

export function getPatchRegistrationsRegistrationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.registrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRegistrationsRegistrationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRegistrationsRegistrationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.registrations>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRegistrationsRegistrationIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdChildrenIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/children/', params] as const
}

export function getRegistrationsRegistrationIdChildrenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['children']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdChildrenIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdChildrenIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdChildrenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdChildrenIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['children']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdChildrenIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdCitationsIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/citations/', params] as const
}

export function getRegistrationsRegistrationIdCitationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['citations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdCitationsIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdCitationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .citations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdCitationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdCitationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['citations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdCitationsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['citations']>[0],
) {
  return [
    'registrations',
    '/registrations/{registration_id}/citations/{citation_id}/',
    params,
    params2,
  ] as const
}

export function getRegistrationsRegistrationIdCitationsCitationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['citations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .citations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdCitationsCitationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.registrations>['citations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdCitationsCitationIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdCommentsIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/comments/', params] as const
}

export function getRegistrationsRegistrationIdCommentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdCommentsIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdCommentsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdCommentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdCommentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdCommentsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdContributorsIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/contributors/', params] as const
}

export function getRegistrationsRegistrationIdContributorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['contributors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdContributorsIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdContributorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdContributorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['contributors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdContributorsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['contributors']>[0],
) {
  return [
    'registrations',
    '/registrations/{registration_id}/contributors/{user_id}/',
    params,
    params2,
  ] as const
}

export function getRegistrationsRegistrationIdContributorsUserIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['contributors']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .contributors(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdContributorsUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.registrations>['contributors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdFilesIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/files/', params] as const
}

export function getRegistrationsRegistrationIdFilesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdFilesIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdFilesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdFilesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdFilesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdFilesProviderIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
) {
  return [
    'registrations',
    '/registrations/{registration_id}/files/{provider}/',
    params,
    params2,
  ] as const
}

export function getRegistrationsRegistrationIdFilesProviderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdFilesProviderIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdFilesProviderIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdFilesProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.registrations>['files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdFilesProviderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdFilesProviderIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0],
) {
  return [
    'registrations',
    '/registrations/{registration_id}/files/{provider}/{path}/',
    params,
    params2,
    params3,
  ] as const
}

export function getRegistrationsRegistrationIdFilesProviderPathIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .files(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdFilesProviderPathIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.registrations>['files']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdForksIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/forks/', params] as const
}

export function getRegistrationsRegistrationIdForksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['forks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdForksIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdForksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdForksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdForksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['forks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdForksIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRegistrationsRegistrationIdForksIndexMutationKey() {
  return ['registrations', '/registrations/{registration_id}/forks/', 'POST'] as const
}

export function getPostRegistrationsRegistrationIdForksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registrations>['forks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registrations>['forks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrationsRegistrationIdForksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrations(params).forks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegistrationsRegistrationIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registrations>['forks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registrations>['forks']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegistrationsRegistrationIdForksIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdIdentifiersIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/identifiers/', params] as const
}

export function getRegistrationsRegistrationIdIdentifiersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['identifiers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdIdentifiersIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdIdentifiersIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .identifiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdIdentifiersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdIdentifiersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['identifiers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdIdentifiersIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdInstitutionsIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/institutions/', params] as const
}

export function getRegistrationsRegistrationIdInstitutionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['institutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdInstitutionsIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdInstitutionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdInstitutionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['institutions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdInstitutionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdLinkedNodesIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/linked_nodes/', params] as const
}

export function getRegistrationsRegistrationIdLinkedNodesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['linked_nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdLinkedNodesIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdLinkedNodesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdLinkedNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdLinkedNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['linked_nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdLinkedNodesIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdLogsIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/logs/', params] as const
}

export function getRegistrationsRegistrationIdLogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdLogsIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdLogsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdLogsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdLogsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/view_only_links/', params] as const
}

export function getRegistrationsRegistrationIdViewOnlyLinksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['view_only_links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .view_only_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdViewOnlyLinksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['view_only_links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdViewOnlyLinksIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0],
) {
  return [
    'registrations',
    '/registrations/{registration_id}/view_only_links/{link_id}/',
    params,
    params2,
  ] as const
}

export function getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .view_only_links(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdViewOnlyLinksLinkIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  params2: () => Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRegistrationsRegistrationIdWikisIndexQueryKey(
  params: Parameters<typeof client.registrations>[0],
) {
  return ['registrations', '/registrations/{registration_id}/wikis/', params] as const
}

export function getRegistrationsRegistrationIdWikisIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: Parameters<ReturnType<typeof client.registrations>['wikis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationsRegistrationIdWikisIndexQueryKey>
  >({
    queryKey: getRegistrationsRegistrationIdWikisIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrations(params)
        .wikis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistrationsRegistrationIdWikisIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationsRegistrationIdWikisIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['wikis']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrationsRegistrationIdWikisIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSchemaResponsesIndexQueryKey() {
  return ['schema_responses', '/schema_responses/'] as const
}

export function getSchemaResponsesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.get>>['error'], null>,
>(options?: Parameters<typeof client.schema_responses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesIndexQueryKey>
  >({
    queryKey: getSchemaResponsesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema_responses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaResponsesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema_responses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemaResponsesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSchemaResponsesIndexMutationKey() {
  return ['schema_responses', '/schema_responses/', 'POST'] as const
}

export function getPostSchemaResponsesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schema_responses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schema_responses.post>[0]
      options?: Parameters<typeof client.schema_responses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchemaResponsesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema_responses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSchemaResponsesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.schema_responses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.schema_responses.post>[0]
            options?: Parameters<typeof client.schema_responses.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSchemaResponsesIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchemaResponsesSchemaResponseIdQueryKey(
  params: Parameters<typeof client.schema_responses>[0],
) {
  return ['schema_responses', '/schema_responses/{schema_response_id}', params] as const
}

export function getSchemaResponsesSchemaResponseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: Parameters<ReturnType<typeof client.schema_responses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesSchemaResponseIdQueryKey>
  >({
    queryKey: getSchemaResponsesSchemaResponseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schema_responses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesSchemaResponseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaResponsesSchemaResponseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemaResponsesSchemaResponseIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSchemaResponsesSchemaResponseIdMutationKey() {
  return ['schema_responses', '/schema_responses/{schema_response_id}', 'DELETE'] as const
}

export function getDeleteSchemaResponsesSchemaResponseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schema_responses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schema_responses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.schema_responses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSchemaResponsesSchemaResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema_responses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.schema_responses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.schema_responses>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSchemaResponsesSchemaResponseIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSchemaResponsesSchemaResponseIdMutationKey() {
  return ['schema_responses', '/schema_responses/{schema_response_id}', 'PATCH'] as const
}

export function getPatchSchemaResponsesSchemaResponseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schema_responses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.schema_responses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.schema_responses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSchemaResponsesSchemaResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema_responses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.schema_responses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.schema_responses>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSchemaResponsesSchemaResponseIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchemaResponsesSchemaResponseIdActionsIndexQueryKey(
  params: Parameters<typeof client.schema_responses>[0],
) {
  return ['schema_responses', '/schema_responses/{schema_response_id}/actions/', params] as const
}

export function getSchemaResponsesSchemaResponseIdActionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsIndexQueryKey>
  >({
    queryKey: getSchemaResponsesSchemaResponseIdActionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schema_responses(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesSchemaResponseIdActionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemaResponsesSchemaResponseIdActionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostSchemaResponsesSchemaResponseIdActionsIndexMutationKey() {
  return ['schema_responses', '/schema_responses/{schema_response_id}/actions/', 'POST'] as const
}

export function getPostSchemaResponsesSchemaResponseIdActionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schema_responses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schema_responses>['actions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchemaResponsesSchemaResponseIdActionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema_responses(params).actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSchemaResponsesSchemaResponseIdActionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.schema_responses>['actions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSchemaResponsesSchemaResponseIdActionsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey(
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['actions']>[0],
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/actions/{schema_response_action_id}',
    params,
    params2,
  ] as const
}

export function getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['actions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey>
  >({
    queryKey: getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schema_responses(params)
        .actions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  params2: () => Parameters<ReturnType<typeof client.schema_responses>['actions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey(
  params: Parameters<typeof client.schema_responses>[0],
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/schema_blocks/',
    params,
  ] as const
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey>
  >({
    queryKey: getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schema_responses(params)
        .schema_blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesSchemaResponseIdSchemaBlocksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey(
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0],
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/schema_blocks/{schema_response_block_id}',
    params,
    params2,
  ] as const
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey>
  >({
    queryKey: getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schema_responses(params)
        .schema_blocks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schema_responses>[0],
  params2: () => Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSchemasRegistrationsIndexQueryKey() {
  return ['schemas', '/schemas/registrations/'] as const
}

export function getSchemasRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schemas.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.schemas.registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schemas.registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasRegistrationsIndexQueryKey>
  >({
    queryKey: getSchemasRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schemas.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchemasRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schemas.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.registrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.schemas.registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemasRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchemasRegistrationsRegistrationSchemaIdQueryKey(
  params: Parameters<typeof client.schemas.registrations>[0],
) {
  return ['schemas', '/schemas/registrations/{registration_schema_id}', params] as const
}

export function getSchemasRegistrationsRegistrationSchemaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schemas.registrations>[0],
  options?: Parameters<ReturnType<typeof client.schemas.registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasRegistrationsRegistrationSchemaIdQueryKey>
  >({
    queryKey: getSchemasRegistrationsRegistrationSchemaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schemas
        .registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemasRegistrationsRegistrationSchemaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schemas.registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasRegistrationsRegistrationSchemaIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas.registrations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchemasRegistrationsRegistrationSchemaIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTaxonomiesIndexQueryKey() {
  return ['taxonomies', '/taxonomies/'] as const
}

export function getTaxonomiesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(options?: Parameters<typeof client.taxonomies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesIndexQueryKey>
  >({
    queryKey: getTaxonomiesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxonomies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTaxonomiesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTaxonomiesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTaxonomiesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTaxonomiesTaxonomyIdIndexQueryKey(
  params: Parameters<typeof client.taxonomies>[0],
) {
  return ['taxonomies', '/taxonomies/{taxonomy_id}/', params] as const
}

export function getTaxonomiesTaxonomyIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxonomies>[0],
  options?: Parameters<ReturnType<typeof client.taxonomies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesTaxonomyIdIndexQueryKey>
  >({
    queryKey: getTaxonomiesTaxonomyIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .taxonomies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTaxonomiesTaxonomyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.taxonomies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTaxonomiesTaxonomyIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTaxonomiesTaxonomyIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersIndexQueryKey() {
  return ['users', '/users/'] as const
}

export function getUsersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIndexQueryKey>
  >({
    queryKey: getUsersIndexQueryKey(),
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

export function createUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/', params] as const
}

export function getUsersUserIdIndexQueryOptions<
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
    ReturnType<typeof getUsersUserIdIndexQueryKey>
  >({
    queryKey: getUsersUserIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchUsersUserIdIndexMutationKey() {
  return ['users', '/users/{user_id}/', 'PATCH'] as const
}

export function getPatchUsersUserIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersUserIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersUserIdIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdAddonsIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/addons/', params] as const
}

export function getUsersUserIdAddonsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['addons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAddonsIndexQueryKey>
  >({
    queryKey: getUsersUserIdAddonsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAddonsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAddonsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['addons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAddonsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdAddonsProviderIndexQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
) {
  return ['users', '/users/{user_id}/addons/{provider}/', params, params2] as const
}

export function getUsersUserIdAddonsProviderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAddonsProviderIndexQueryKey>
  >({
    queryKey: getUsersUserIdAddonsProviderIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .addons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAddonsProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAddonsProviderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAddonsProviderIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdAddonsProviderAccountsIndexQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
) {
  return ['users', '/users/{user_id}/addons/{provider}/accounts/', params, params2] as const
}

export function getUsersUserIdAddonsProviderAccountsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAddonsProviderAccountsIndexQueryKey>
  >({
    queryKey: getUsersUserIdAddonsProviderAccountsIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .addons(params2)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAddonsProviderAccountsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAddonsProviderAccountsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAddonsProviderAccountsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0],
) {
  return [
    'users',
    '/users/{user_id}/addons/{provider}/accounts/{account_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey>
  >({
    queryKey: getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .addons(params2)
        .accounts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdAddonsProviderAccountsAccountIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['addons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdInstitutionsIndexQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_id}/institutions/', params] as const
}

export function getUsersUserIdInstitutionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['institutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdInstitutionsIndexQueryKey>
  >({
    queryKey: getUsersUserIdInstitutionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdInstitutionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['institutions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdInstitutionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdNodesIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/nodes/', params] as const
}

export function getUsersUserIdNodesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdNodesIndexQueryKey>
  >({
    queryKey: getUsersUserIdNodesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdNodesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPreprintsIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/preprints/', params] as const
}

export function getUsersUserIdPreprintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['preprints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPreprintsIndexQueryKey>
  >({
    queryKey: getUsersUserIdPreprintsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPreprintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['preprints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPreprintsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdRegistrationsIndexQueryKey(
  params: Parameters<typeof client.users>[0],
) {
  return ['users', '/users/{user_id}/registrations/', params] as const
}

export function getUsersUserIdRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdRegistrationsIndexQueryKey>
  >({
    queryKey: getUsersUserIdRegistrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdRegistrationsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getViewOnlyLinksLinkIdIndexQueryKey(
  params: Parameters<typeof client.view_only_links>[0],
) {
  return ['view_only_links', '/view_only_links/{link_id}/', params] as const
}

export function getViewOnlyLinksLinkIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.view_only_links>[0],
  options?: Parameters<ReturnType<typeof client.view_only_links>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getViewOnlyLinksLinkIdIndexQueryKey>
  >({
    queryKey: getViewOnlyLinksLinkIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .view_only_links(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createViewOnlyLinksLinkIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.view_only_links>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getViewOnlyLinksLinkIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getViewOnlyLinksLinkIdNodesIndexQueryKey(
  params: Parameters<typeof client.view_only_links>[0],
) {
  return ['view_only_links', '/view_only_links/{link_id}/nodes/', params] as const
}

export function getViewOnlyLinksLinkIdNodesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.view_only_links>[0],
  options?: Parameters<ReturnType<typeof client.view_only_links>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getViewOnlyLinksLinkIdNodesIndexQueryKey>
  >({
    queryKey: getViewOnlyLinksLinkIdNodesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .view_only_links(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createViewOnlyLinksLinkIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.view_only_links>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getViewOnlyLinksLinkIdNodesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getViewOnlyLinksLinkIdNodesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWikisWikiIdIndexQueryKey(params: Parameters<typeof client.wikis>[0]) {
  return ['wikis', '/wikis/{wiki_id}/', params] as const
}

export function getWikisWikiIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wikis>[0],
  options?: Parameters<ReturnType<typeof client.wikis>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikisWikiIdIndexQueryKey>
  >({
    queryKey: getWikisWikiIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wikis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWikisWikiIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.wikis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWikisWikiIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWikisWikiIdIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getWikisWikiIdContentIndexQueryKey(params: Parameters<typeof client.wikis>[0]) {
  return ['wikis', '/wikis/{wiki_id}/content/', params] as const
}

export function getWikisWikiIdContentIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wikis>[0],
  options?: Parameters<ReturnType<typeof client.wikis>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikisWikiIdContentIndexQueryKey>
  >({
    queryKey: getWikisWikiIdContentIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wikis(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWikisWikiIdContentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wikis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWikisWikiIdContentIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWikisWikiIdContentIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
