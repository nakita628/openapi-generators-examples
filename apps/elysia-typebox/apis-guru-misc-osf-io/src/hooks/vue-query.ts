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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getActionsIndexQueryKey() {
  return ['actions', '/actions/'] as const
}

export function getActionsIndexQueryOptions(options?: Parameters<typeof client.actions.get>[0]) {
  return {
    queryKey: getActionsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
          ReturnType<typeof getActionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.actions.get({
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

export function getAddonsIndexQueryKey() {
  return ['addons', '/addons/'] as const
}

export function getAddonsIndexQueryOptions(options?: Parameters<typeof client.addons.get>[0]) {
  return {
    queryKey: getAddonsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
          ReturnType<typeof getAddonsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddonsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addons.get({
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

export function getCitationsStylesIndexQueryKey() {
  return ['citations', '/citations/styles/'] as const
}

export function getCitationsStylesIndexQueryOptions(
  options?: Parameters<typeof client.citations.styles.get>[0],
) {
  return {
    queryKey: getCitationsStylesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.citations.styles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCitationsStylesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.citations.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
          ReturnType<typeof getCitationsStylesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.citations.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCitationsStylesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.citations.styles.get({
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

export function getCitationsStylesStyleIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.citations.styles>[0]>,
) {
  return ['citations', '/citations/styles/{style_id}/', toValue(params)] as const
}

export function getCitationsStylesStyleIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.citations.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.citations.styles>['get']>[0],
) {
  return {
    queryKey: computed(() => getCitationsStylesStyleIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.citations
        .styles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCitationsStylesStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.citations.styles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCitationsStylesStyleIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.citations.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCitationsStylesStyleIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.citations
          .styles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsIndexQueryKey() {
  return ['collections', '/collections/'] as const
}

export function getCollectionsIndexQueryOptions(
  options?: Parameters<typeof client.collections.get>[0],
) {
  return {
    queryKey: getCollectionsIndexQueryKey(),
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

export function useCollectionsIndex<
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
          ReturnType<typeof getCollectionsIndexQueryKey>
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
      queryKey: getCollectionsIndexQueryKey(),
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

export function usePostCollectionsIndex<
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
  const mutationDefaults = getPostCollectionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_id}/', toValue(params)] as const
}

export function getCollectionsCollectionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdIndex<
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
          ReturnType<typeof getCollectionsCollectionIdIndexQueryKey>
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
      queryKey: computed(() => getCollectionsCollectionIdIndexQueryKey(params)),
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

export function getDeleteCollectionsCollectionIdIndexMutationKey() {
  return ['collections', '/collections/{collection_id}/', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionIdIndexMutationOptions<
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
    mutationKey: getDeleteCollectionsCollectionIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionIdIndex<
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
  const mutationDefaults = getDeleteCollectionsCollectionIdIndexMutationOptions<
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

export function getCollectionsCollectionIdCollectedMetadataIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/',
    toValue(params),
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdCollectedMetadataIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .collected_metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCollectedMetadataIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdCollectedMetadataIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .collected_metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
        .collections(toValue(params))
        .collected_metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdCollectedMetadataIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsCollectionIdCollectedMetadataIndexMutationOptions<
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

export function getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCollectedMetadataCgmId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .collected_metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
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
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdCollectedMetadataCgmId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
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
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionIdCollectedMetadataCgmId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionIdCollectedMetadataCgmIdMutationOptions<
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

export function getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.collections>['collected_metadata']
    >['relationships']['subjects']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .relationships.subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.collections>['collected_metadata']
      >['relationships']['subjects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .collected_metadata(toValue(params2))
          .relationships.subjects.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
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
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .relationships.subjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexMutationOptions<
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

export function getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
) {
  return [
    'collections',
    '/collections/{collection_id}/collected_metadata/{cgm_id}/subjects/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .collected_metadata(toValue(params2))
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']>['subjects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .collected_metadata(toValue(params2))
          .subjects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdLinkedNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_id}/linked_nodes', toValue(params)] as const
}

export function getCollectionsCollectionIdLinkedNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['linked_nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLinkedNodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLinkedNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLinkedNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLinkedNodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .linked_nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return [
    'collections',
    '/collections/{collection_id}/linked_nodes/relationships/',
    toValue(params),
  ] as const
}

export function getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<
    ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .linked_nodes.relationships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLinkedNodesRelationshipsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.collections>['linked_nodes']['relationships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .linked_nodes.relationships.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
        .collections(toValue(params))
        .linked_nodes.relationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']>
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
    getPostCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
        .collections(toValue(params))
        .linked_nodes.relationships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']>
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
    getDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndexMutationOptions<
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

export function getCollectionsCollectionIdLinkedPreprintsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collection_id}/linked_preprints/', toValue(params)] as const
}

export function getCollectionsCollectionIdLinkedPreprintsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['linked_preprints']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLinkedPreprintsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .linked_preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLinkedPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLinkedPreprintsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLinkedPreprintsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .linked_preprints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return [
    'collections',
    '/collections/{collection_id}/linked_registrations/',
    toValue(params),
  ] as const
}

export function getCollectionsCollectionIdLinkedRegistrationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['linked_registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .linked_registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLinkedRegistrationsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .linked_registrations.get({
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

export function getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return [
    'collections',
    '/collections/{collection_id}/linked_registrations/relationships/',
    toValue(params),
  ] as const
}

export function getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<
    ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .linked_registrations.relationships.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.collections>['linked_registrations']['relationships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .linked_registrations.relationships.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
        .collections(toValue(params))
        .linked_registrations.relationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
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
        .collections(toValue(params))
        .linked_registrations.relationships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexMutationOptions<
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

export function getCommentsCommentIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{comment_id}/', toValue(params)] as const
}

export function getCommentsCommentIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsCommentIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommentsCommentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsCommentIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsCommentIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommentsCommentIdIndexMutationKey() {
  return ['comments', '/comments/{comment_id}/', 'PUT'] as const
}

export function getPutCommentsCommentIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommentsCommentIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommentsCommentIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCommentsCommentIdIndexMutationKey() {
  return ['comments', '/comments/{comment_id}/', 'DELETE'] as const
}

export function getDeleteCommentsCommentIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommentsCommentIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsCommentIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDraftRegistrationsIndexQueryKey() {
  return ['draft_registrations', '/draft_registrations/'] as const
}

export function getDraftRegistrationsIndexQueryOptions(
  options?: Parameters<typeof client.draft_registrations.get>[0],
) {
  return {
    queryKey: getDraftRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.draft_registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.draft_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.draft_registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.draft_registrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft_registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDraftRegistrationsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.draft_registrations.get({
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

export function usePostDraftRegistrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDraftRegistrationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDraftRegistrationsDraftIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
) {
  return ['draft_registrations', '/draft_registrations/{draft_id}/', toValue(params)] as const
}

export function getDraftRegistrationsDraftIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.draft_registrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getDraftRegistrationsDraftIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsDraftIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsDraftIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDraftRegistrationsDraftIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .draft_registrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>) {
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
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDraftRegistrationsDraftIdIndexMutationOptions<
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

export function getPatchDraftRegistrationsDraftIdIndexMutationKey() {
  return ['draft_registrations', '/draft_registrations/{draft_id}/', 'PATCH'] as const
}

export function getPatchDraftRegistrationsDraftIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>) {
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
      const { data, error } = await client.draft_registrations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDraftRegistrationsDraftIdIndexMutationOptions<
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

export function getDraftRegistrationsDraftIdContributorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
) {
  return [
    'draft_registrations',
    '/draft_registrations/{draft_id}/contributors/',
    toValue(params),
  ] as const
}

export function getDraftRegistrationsDraftIdContributorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['get']>[0],
) {
  return {
    queryKey: computed(() => getDraftRegistrationsDraftIdContributorsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsDraftIdContributorsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsDraftIdContributorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDraftRegistrationsDraftIdContributorsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .draft_registrations(toValue(params))
          .contributors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>) {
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
        .draft_registrations(toValue(params))
        .contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDraftRegistrationsDraftIdContributorsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDraftRegistrationsDraftIdContributorsIndexMutationOptions<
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

export function getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0]
  >,
) {
  return [
    'draft_registrations',
    '/draft_registrations/{draft_id}/contributors/{user_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDraftRegistrationsDraftIdContributorsUserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .contributors(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsDraftIdContributorsUserIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .draft_registrations(toValue(params))
          .contributors(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDraftRegistrationsDraftIdInstitutionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
) {
  return [
    'draft_registrations',
    '/draft_registrations/{draft_id}/institutions/',
    toValue(params),
  ] as const
}

export function getDraftRegistrationsDraftIdInstitutionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.draft_registrations>['institutions']['get']>[0],
) {
  return {
    queryKey: computed(() => getDraftRegistrationsDraftIdInstitutionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsDraftIdInstitutionsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsDraftIdInstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDraftRegistrationsDraftIdInstitutionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .draft_registrations(toValue(params))
          .institutions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDraftRegistrationsDraftIdSubjectsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
) {
  return [
    'draft_registrations',
    '/draft_registrations/{draft_id}/subjects/',
    toValue(params),
  ] as const
}

export function getDraftRegistrationsDraftIdSubjectsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.draft_registrations>['subjects']['get']>[0],
) {
  return {
    queryKey: computed(() => getDraftRegistrationsDraftIdSubjectsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .draft_registrations(toValue(params))
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDraftRegistrationsDraftIdSubjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.draft_registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDraftRegistrationsDraftIdSubjectsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['subjects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDraftRegistrationsDraftIdSubjectsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .draft_registrations(toValue(params))
          .subjects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilesFileIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
) {
  return ['files', '/files/{file_id}/', toValue(params)] as const
}

export function getFilesFileIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchFilesFileIdIndexMutationKey() {
  return ['files', '/files/{file_id}/', 'PATCH'] as const
}

export function getPatchFilesFileIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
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
      const { data, error } = await client.files(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesFileIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdVersionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
) {
  return ['files', '/files/{file_id}/versions/', toValue(params)] as const
}

export function getFilesFileIdVersionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdVersionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdVersionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdVersionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilesFileIdVersionsVersionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['versions']>[0]>,
) {
  return [
    'files',
    '/files/{file_id}/versions/{version_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFilesFileIdVersionsVersionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdVersionsVersionIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdVersionsVersionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdVersionsVersionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdVersionsVersionIdIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstitutionsIndexQueryKey() {
  return ['institutions', '/institutions/'] as const
}

export function getInstitutionsIndexQueryOptions(
  options?: Parameters<typeof client.institutions.get>[0],
) {
  return {
    queryKey: getInstitutionsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.institutions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInstitutionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
          ReturnType<typeof getInstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstitutionsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.institutions.get({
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

export function getInstitutionsInstitutionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
) {
  return ['institutions', '/institutions/{institution_id}/', toValue(params)] as const
}

export function getInstitutionsInstitutionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: Parameters<ReturnType<typeof client.institutions>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstitutionsInstitutionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .institutions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstitutionsInstitutionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionsInstitutionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstitutionsInstitutionIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .institutions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstitutionsInstitutionIdNodesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
) {
  return ['institutions', '/institutions/{institution_id}/nodes/', toValue(params)] as const
}

export function getInstitutionsInstitutionIdNodesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: Parameters<ReturnType<typeof client.institutions>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstitutionsInstitutionIdNodesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .institutions(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstitutionsInstitutionIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionsInstitutionIdNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstitutionsInstitutionIdNodesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .institutions(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstitutionsInstitutionIdRegistrationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
) {
  return ['institutions', '/institutions/{institution_id}/registrations/', toValue(params)] as const
}

export function getInstitutionsInstitutionIdRegistrationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: Parameters<ReturnType<typeof client.institutions>['registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstitutionsInstitutionIdRegistrationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .institutions(toValue(params))
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstitutionsInstitutionIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionsInstitutionIdRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstitutionsInstitutionIdRegistrationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .institutions(toValue(params))
          .registrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstitutionsInstitutionIdUsersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
) {
  return ['institutions', '/institutions/{institution_id}/users/', toValue(params)] as const
}

export function getInstitutionsInstitutionIdUsersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: Parameters<ReturnType<typeof client.institutions>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstitutionsInstitutionIdUsersIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .institutions(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstitutionsInstitutionIdUsersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.institutions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionsInstitutionIdUsersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstitutionsInstitutionIdUsersIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .institutions(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLicenseLicenseIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.license>[0]>,
) {
  return ['license', '/license/{license_id}/', toValue(params)] as const
}

export function getLicenseLicenseIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.license>[0]>,
  options?: Parameters<ReturnType<typeof client.license>['get']>[0],
) {
  return {
    queryKey: computed(() => getLicenseLicenseIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .license(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLicenseLicenseIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.license>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLicenseLicenseIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.license>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLicenseLicenseIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .license(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLicensesIndexQueryKey() {
  return ['licenses', '/licenses/'] as const
}

export function getLicensesIndexQueryOptions(options?: Parameters<typeof client.licenses.get>[0]) {
  return {
    queryKey: getLicensesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLicensesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getLicensesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLicensesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.licenses.get({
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

export function getLogsLogIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
) {
  return ['logs', '/logs/{log_id}/', toValue(params)] as const
}

export function getLogsLogIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsLogIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsLogIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsLogIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesIndexQueryKey() {
  return ['nodes', '/nodes/'] as const
}

export function getNodesIndexQueryOptions(options?: Parameters<typeof client.nodes.get>[0]) {
  return {
    queryKey: getNodesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nodes.get({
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

export function usePostNodesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.nodes.post>[0]
            options?: Parameters<typeof client.nodes.post>[1]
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
  const mutationDefaults = getPostNodesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesNodeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/', toValue(params)] as const
}

export function getNodesNodeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteNodesNodeIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/', 'DELETE'] as const
}

export function getDeleteNodesNodeIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNodesNodeIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchNodesNodeIdIndexMutationKey() {
  return ['nodes', '/nodes/{node_id}/', 'PATCH'] as const
}

export function getPatchNodesNodeIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNodesNodeIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesNodeIdAddonsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/addons/', toValue(params)] as const
}

export function getNodesNodeIdAddonsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdAddonsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdAddonsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdAddonsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdAddonsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdAddonsProviderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/addons/{provider}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdAddonsProviderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdAddonsProviderIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdAddonsProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdAddonsProviderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdAddonsProviderIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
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
      const { data, error } = await client
        .nodes(toValue(params))
        .addons(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNodesNodeIdAddonsProviderIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNodesNodeIdAddonsProviderIndexMutationOptions<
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

export function getNodesNodeIdAddonsProviderFoldersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/addons/{provider}/folders/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdAddonsProviderFoldersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdAddonsProviderFoldersIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .addons(toValue(params2))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdAddonsProviderFoldersIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdAddonsProviderFoldersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdAddonsProviderFoldersIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .addons(toValue(params2))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdChildrenIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/children/', toValue(params)] as const
}

export function getNodesNodeIdChildrenIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['children']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdChildrenIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdChildrenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdChildrenIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdChildrenIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .children.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).children.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdChildrenIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdChildrenIndexMutationOptions<TError, TOnMutateResult>(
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

export function getNodesNodeIdCitationIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/citation/', toValue(params)] as const
}

export function getNodesNodeIdCitationIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['citation']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdCitationIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .citation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdCitationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdCitationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['citation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdCitationIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .citation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdCitationStyleIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['citation']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/citation/{style_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdCitationStyleIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['citation']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdCitationStyleIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .citation(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdCitationStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['citation']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdCitationStyleIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdCitationStyleIdIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .citation(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdCommentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/comments/', toValue(params)] as const
}

export function getNodesNodeIdCommentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdCommentsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdCommentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdCommentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdCommentsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdCommentsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdCommentsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getNodesNodeIdContributorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/contributors/', toValue(params)] as const
}

export function getNodesNodeIdContributorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['contributors']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdContributorsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdContributorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdContributorsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .contributors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdContributorsIndexMutationOptions<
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

export function getNodesNodeIdContributorsUserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/contributors/{user_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdContributorsUserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdContributorsUserIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .contributors(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdContributorsUserIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdContributorsUserIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdContributorsUserIdIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .contributors(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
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
      const { data, error } = await client
        .nodes(toValue(params))
        .contributors(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodesNodeIdContributorsUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNodesNodeIdContributorsUserIdIndexMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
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
      const { data, error } = await client
        .nodes(toValue(params))
        .contributors(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNodesNodeIdContributorsUserIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['contributors']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNodesNodeIdContributorsUserIdIndexMutationOptions<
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

export function getNodesNodeIdDraftRegistrationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/draft_registrations/', toValue(params)] as const
}

export function getNodesNodeIdDraftRegistrationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdDraftRegistrationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .draft_registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdDraftRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdDraftRegistrationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .draft_registrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client
        .nodes(toValue(params))
        .draft_registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdDraftRegistrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdDraftRegistrationsIndexMutationOptions<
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

export function getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/draft_registrations/{draft_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdDraftRegistrationsDraftIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .draft_registrations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdDraftRegistrationsDraftIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .draft_registrations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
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
        .nodes(toValue(params))
        .draft_registrations(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodesNodeIdDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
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
        .nodes(toValue(params))
        .draft_registrations(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNodesNodeIdDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNodesNodeIdDraftRegistrationsDraftIdIndexMutationOptions<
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

export function getNodesNodeIdFilesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/files/', toValue(params)] as const
}

export function getNodesNodeIdFilesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdFilesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdFilesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdFilesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdFilesProvidersProviderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/files/providers/{provider}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdFilesProvidersProviderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdFilesProvidersProviderIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .files.providers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdFilesProvidersProviderIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdFilesProvidersProviderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdFilesProvidersProviderIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .files.providers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdFilesProviderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/files/{provider}/', toValue(params), toValue(params2)] as const
}

export function getNodesNodeIdFilesProviderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdFilesProviderIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdFilesProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdFilesProviderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdFilesProviderIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdFilesProviderPathIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/files/{provider}/{path}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getNodesNodeIdFilesProviderPathIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNodesNodeIdFilesProviderPathIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .files(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdFilesProviderPathIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['files']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdFilesProviderPathIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getNodesNodeIdFilesProviderPathIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .files(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdForksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/forks/', toValue(params)] as const
}

export function getNodesNodeIdForksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['forks']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdForksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdForksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdForksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdForksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .forks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).forks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdForksIndexMutationOptions<TError, TOnMutateResult>(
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

export function getNodesNodeIdIdentifiersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/identifiers/', toValue(params)] as const
}

export function getNodesNodeIdIdentifiersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['identifiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdIdentifiersIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .identifiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdIdentifiersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdIdentifiersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['identifiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdIdentifiersIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .identifiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdInstitutionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/institutions/', toValue(params)] as const
}

export function getNodesNodeIdInstitutionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['institutions']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdInstitutionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdInstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdInstitutionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .institutions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdLinkedNodesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/linked_nodes/', toValue(params)] as const
}

export function getNodesNodeIdLinkedNodesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['linked_nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdLinkedNodesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdLinkedNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdLinkedNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdLinkedNodesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .linked_nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdLogsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/logs/', toValue(params)] as const
}

export function getNodesNodeIdLogsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdLogsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdLogsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdLogsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdPreprintsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/preprints/', toValue(params)] as const
}

export function getNodesNodeIdPreprintsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['preprints']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdPreprintsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdPreprintsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdPreprintsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .preprints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdRegistrationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/registrations/', toValue(params)] as const
}

export function getNodesNodeIdRegistrationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdRegistrationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdRegistrationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .registrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdViewOnlyLinksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/view_only_links/', toValue(params)] as const
}

export function getNodesNodeIdViewOnlyLinksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['view_only_links']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdViewOnlyLinksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .view_only_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdViewOnlyLinksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdViewOnlyLinksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['view_only_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdViewOnlyLinksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .view_only_links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0]>,
) {
  return [
    'nodes',
    '/nodes/{node_id}/view_only_links/{link_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNodesNodeIdViewOnlyLinksLinkIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .view_only_links(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdViewOnlyLinksLinkIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .view_only_links(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesNodeIdWikisIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{node_id}/wikis/', toValue(params)] as const
}

export function getNodesNodeIdWikisIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['wikis']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdWikisIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .wikis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdWikisIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdWikisIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdWikisIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .wikis.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintProvidersIndexQueryKey() {
  return ['preprint_providers', '/preprint_providers/'] as const
}

export function getPreprintProvidersIndexQueryOptions(
  options?: Parameters<typeof client.preprint_providers.get>[0],
) {
  return {
    queryKey: getPreprintProvidersIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.preprint_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.preprint_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprint_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.preprint_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.preprint_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintProvidersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprint_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPreprintProvidersIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.preprint_providers.get({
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

export function getPreprintProvidersPreprintProviderIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/',
    toValue(params),
  ] as const
}

export function getPreprintProvidersPreprintProviderIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.preprint_providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintProvidersPreprintProviderIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprint_providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintProvidersPreprintProviderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintProvidersPreprintProviderIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintProvidersPreprintProviderIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprint_providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/licenses/',
    toValue(params),
  ] as const
}

export function getPreprintProvidersPreprintProviderIdLicensesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.preprint_providers>['licenses']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprint_providers(toValue(params))
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintProvidersPreprintProviderIdLicensesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprint_providers(toValue(params))
          .licenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/preprints/',
    toValue(params),
  ] as const
}

export function getPreprintProvidersPreprintProviderIdPreprintsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.preprint_providers>['preprints']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprint_providers(toValue(params))
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintProvidersPreprintProviderIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprint_providers(toValue(params))
          .preprints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
) {
  return [
    'preprint_providers',
    '/preprint_providers/{preprint_provider_id}/taxonomies/',
    toValue(params),
  ] as const
}

export function getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprint_providers(toValue(params))
        .taxonomies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintProvidersPreprintProviderIdTaxonomiesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprint_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprint_providers(toValue(params))
          .taxonomies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintsIndexQueryKey() {
  return ['preprints', '/preprints/'] as const
}

export function getPreprintsIndexQueryOptions(
  options?: Parameters<typeof client.preprints.get>[0],
) {
  return {
    queryKey: getPreprintsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.preprints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
          ReturnType<typeof getPreprintsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPreprintsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.preprints.get({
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

export function usePostPreprintsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.preprints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.preprints.post>[0]
            options?: Parameters<typeof client.preprints.post>[1]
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
  const mutationDefaults = getPostPreprintsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPreprintsPreprintIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
) {
  return ['preprints', '/preprints/{preprint_id}/', toValue(params)] as const
}

export function getPreprintsPreprintIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: Parameters<ReturnType<typeof client.preprints>['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintsPreprintIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintsPreprintIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>) {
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
      const { data, error } = await client.preprints(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPreprintsPreprintIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPreprintsPreprintIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPreprintsPreprintIdBibliographicContributorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
) {
  return [
    'preprints',
    '/preprints/{preprint_id}/bibliographic_contributors/',
    toValue(params),
  ] as const
}

export function getPreprintsPreprintIdBibliographicContributorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: Parameters<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintsPreprintIdBibliographicContributorsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .bibliographic_contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdBibliographicContributorsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdBibliographicContributorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.preprints>['bibliographic_contributors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreprintsPreprintIdBibliographicContributorsIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .bibliographic_contributors.get({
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

export function getPreprintsPreprintIdCitationIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
) {
  return ['preprints', '/preprints/{preprint_id}/citation/', toValue(params)] as const
}

export function getPreprintsPreprintIdCitationIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: Parameters<ReturnType<typeof client.preprints>['citation']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintsPreprintIdCitationIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .citation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdCitationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdCitationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['citation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintsPreprintIdCitationIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .citation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintsPreprintIdCitationStyleIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['citation']>[0]>,
) {
  return [
    'preprints',
    '/preprints/{preprint_id}/citation/{style_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPreprintsPreprintIdCitationStyleIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['citation']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintsPreprintIdCitationStyleIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .citation(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdCitationStyleIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['citation']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdCitationStyleIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintsPreprintIdCitationStyleIdIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .citation(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreprintsPreprintIdContributorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
) {
  return ['preprints', '/preprints/{preprint_id}/contributors/', toValue(params)] as const
}

export function getPreprintsPreprintIdContributorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: Parameters<ReturnType<typeof client.preprints>['contributors']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreprintsPreprintIdContributorsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdContributorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreprintsPreprintIdContributorsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .contributors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>) {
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
      const { data, error } = await client
        .preprints(toValue(params))
        .contributors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPreprintsPreprintIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPreprintsPreprintIdContributorsIndexMutationOptions<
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

export function getPreprintsPreprintIdContributorsUserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['contributors']>[0]>,
) {
  return [
    'preprints',
    '/preprints/{preprint_id}/contributors/{user_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPreprintsPreprintIdContributorsUserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['contributors']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPreprintsPreprintIdContributorsUserIdIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preprints(toValue(params))
        .contributors(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreprintsPreprintIdContributorsUserIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preprints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preprints>['contributors']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPreprintsPreprintIdContributorsUserIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreprintsPreprintIdContributorsUserIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preprints(toValue(params))
          .contributors(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsIndexQueryKey() {
  return ['registrations', '/registrations/'] as const
}

export function getRegistrationsIndexQueryOptions(
  options?: Parameters<typeof client.registrations.get>[0],
) {
  return {
    queryKey: getRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
          ReturnType<typeof getRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistrationsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registrations.get({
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

export function getRegistrationsRegistrationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>) {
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
      const { data, error } = await client.registrations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegistrationsRegistrationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRegistrationsRegistrationIdIndexMutationOptions<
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

export function getRegistrationsRegistrationIdChildrenIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/children/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdChildrenIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['children']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdChildrenIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdChildrenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdChildrenIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdChildrenIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .children.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdCitationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/citations/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdCitationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['citations']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdCitationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .citations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdCitationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdCitationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['citations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdCitationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .citations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['citations']>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/citations/{citation_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistrationsRegistrationIdCitationsCitationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['citations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .citations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdCitationsCitationIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['citations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .citations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdCommentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/comments/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdCommentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdCommentsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdCommentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdCommentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdCommentsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdContributorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/contributors/',
    toValue(params),
  ] as const
}

export function getRegistrationsRegistrationIdContributorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['contributors']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdContributorsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .contributors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdContributorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdContributorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdContributorsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .contributors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['contributors']>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/contributors/{user_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistrationsRegistrationIdContributorsUserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['contributors']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .contributors(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdContributorsUserIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['contributors']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .contributors(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdFilesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/files/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdFilesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdFilesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdFilesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdFilesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdFilesProviderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/files/{provider}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistrationsRegistrationIdFilesProviderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrationsRegistrationIdFilesProviderIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdFilesProviderIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdFilesProviderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrationsRegistrationIdFilesProviderIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0]
  >,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/files/{provider}/{path}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRegistrationsRegistrationIdFilesProviderPathIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .files(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdFilesProviderPathIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.registrations>['files']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .files(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdForksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/forks/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdForksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['forks']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdForksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdForksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdForksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdForksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .forks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>) {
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
      const { data, error } = await client.registrations(toValue(params)).forks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistrationsRegistrationIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistrationsRegistrationIdForksIndexMutationOptions<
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

export function getRegistrationsRegistrationIdIdentifiersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/identifiers/',
    toValue(params),
  ] as const
}

export function getRegistrationsRegistrationIdIdentifiersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['identifiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdIdentifiersIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .identifiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdIdentifiersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdIdentifiersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['identifiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdIdentifiersIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .identifiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdInstitutionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/institutions/',
    toValue(params),
  ] as const
}

export function getRegistrationsRegistrationIdInstitutionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['institutions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdInstitutionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdInstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdInstitutionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .institutions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdLinkedNodesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/linked_nodes/',
    toValue(params),
  ] as const
}

export function getRegistrationsRegistrationIdLinkedNodesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['linked_nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdLinkedNodesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .linked_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdLinkedNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdLinkedNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdLinkedNodesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .linked_nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdLogsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/logs/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdLogsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdLogsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdLogsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdLogsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/view_only_links/',
    toValue(params),
  ] as const
}

export function getRegistrationsRegistrationIdViewOnlyLinksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['view_only_links']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .view_only_links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdViewOnlyLinksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['view_only_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .view_only_links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0]
  >,
) {
  return [
    'registrations',
    '/registrations/{registration_id}/view_only_links/{link_id}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .view_only_links(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdViewOnlyLinksLinkIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.registrations>['view_only_links']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .view_only_links(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistrationsRegistrationIdWikisIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
) {
  return ['registrations', '/registrations/{registration_id}/wikis/', toValue(params)] as const
}

export function getRegistrationsRegistrationIdWikisIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.registrations>['wikis']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrationsRegistrationIdWikisIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrations(toValue(params))
        .wikis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationsRegistrationIdWikisIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationsRegistrationIdWikisIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistrationsRegistrationIdWikisIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrations(toValue(params))
          .wikis.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchemaResponsesIndexQueryKey() {
  return ['schema_responses', '/schema_responses/'] as const
}

export function getSchemaResponsesIndexQueryOptions(
  options?: Parameters<typeof client.schema_responses.get>[0],
) {
  return {
    queryKey: getSchemaResponsesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schema_responses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
          ReturnType<typeof getSchemaResponsesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema_responses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemaResponsesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schema_responses.get({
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

export function usePostSchemaResponsesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSchemaResponsesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSchemaResponsesSchemaResponseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
) {
  return ['schema_responses', '/schema_responses/{schema_response_id}', toValue(params)] as const
}

export function getSchemaResponsesSchemaResponseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: Parameters<ReturnType<typeof client.schema_responses>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchemaResponsesSchemaResponseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schema_responses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesSchemaResponseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemaResponsesSchemaResponseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchemaResponsesSchemaResponseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schema_responses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>) {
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
      const { data, error } = await client.schema_responses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSchemaResponsesSchemaResponseIdMutationOptions<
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

export function getPatchSchemaResponsesSchemaResponseIdMutationKey() {
  return ['schema_responses', '/schema_responses/{schema_response_id}', 'PATCH'] as const
}

export function getPatchSchemaResponsesSchemaResponseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>) {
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
      const { data, error } = await client.schema_responses(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSchemaResponsesSchemaResponseIdMutationOptions<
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

export function getSchemaResponsesSchemaResponseIdActionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/actions/',
    toValue(params),
  ] as const
}

export function getSchemaResponsesSchemaResponseIdActionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchemaResponsesSchemaResponseIdActionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schema_responses(toValue(params))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesSchemaResponseIdActionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchemaResponsesSchemaResponseIdActionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schema_responses(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>) {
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
      const { data, error } = await client
        .schema_responses(toValue(params))
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSchemaResponsesSchemaResponseIdActionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSchemaResponsesSchemaResponseIdActionsIndexMutationOptions<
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

export function getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.schema_responses>['actions']>[0]>,
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/actions/{schema_response_action_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.schema_responses>['actions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schema_responses(toValue(params))
        .actions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.schema_responses>['actions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schema_responses(toValue(params))
          .actions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/schema_blocks/',
    toValue(params),
  ] as const
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schema_responses(toValue(params))
        .schema_blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesSchemaResponseIdSchemaBlocksIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schema_responses(toValue(params))
          .schema_blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0]
  >,
) {
  return [
    'schema_responses',
    '/schema_responses/{schema_response_id}/schema_blocks/{schema_response_block_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schema_responses(toValue(params))
        .schema_blocks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.schema_responses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schema_responses(toValue(params))
          .schema_blocks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchemasRegistrationsIndexQueryKey() {
  return ['schemas', '/schemas/registrations/'] as const
}

export function getSchemasRegistrationsIndexQueryOptions(
  options?: Parameters<typeof client.schemas.registrations.get>[0],
) {
  return {
    queryKey: getSchemasRegistrationsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schemas.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchemasRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schemas.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schemas.registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schemas.registrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemasRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchemasRegistrationsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schemas.registrations.get({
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

export function getSchemasRegistrationsRegistrationSchemaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas.registrations>[0]>,
) {
  return ['schemas', '/schemas/registrations/{registration_schema_id}', toValue(params)] as const
}

export function getSchemasRegistrationsRegistrationSchemaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.schemas.registrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchemasRegistrationsRegistrationSchemaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schemas
        .registrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchemasRegistrationsRegistrationSchemaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schemas.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchemasRegistrationsRegistrationSchemaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchemasRegistrationsRegistrationSchemaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schemas
          .registrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaxonomiesIndexQueryKey() {
  return ['taxonomies', '/taxonomies/'] as const
}

export function getTaxonomiesIndexQueryOptions(
  options?: Parameters<typeof client.taxonomies.get>[0],
) {
  return {
    queryKey: getTaxonomiesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.taxonomies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxonomiesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
          ReturnType<typeof getTaxonomiesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxonomiesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.taxonomies.get({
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

export function getTaxonomiesTaxonomyIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.taxonomies>[0]>,
) {
  return ['taxonomies', '/taxonomies/{taxonomy_id}/', toValue(params)] as const
}

export function getTaxonomiesTaxonomyIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.taxonomies>[0]>,
  options?: Parameters<ReturnType<typeof client.taxonomies>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaxonomiesTaxonomyIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .taxonomies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaxonomiesTaxonomyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.taxonomies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxonomiesTaxonomyIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaxonomiesTaxonomyIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .taxonomies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIndexQueryKey() {
  return ['users', '/users/'] as const
}

export function getUsersIndexQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersIndexQueryKey(),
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

export function useUsersIndex<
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
          ReturnType<typeof getUsersIndexQueryKey>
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
      queryKey: getUsersIndexQueryKey(),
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

export function getUsersUserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/', toValue(params)] as const
}

export function getUsersUserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdIndex<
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
          ReturnType<typeof getUsersUserIdIndexQueryKey>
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
      queryKey: computed(() => getUsersUserIdIndexQueryKey(params)),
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

export function getPatchUsersUserIdIndexMutationKey() {
  return ['users', '/users/{user_id}/', 'PATCH'] as const
}

export function getPatchUsersUserIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdIndex<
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
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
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
  const mutationDefaults = getPatchUsersUserIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdAddonsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/addons/', toValue(params)] as const
}

export function getUsersUserIdAddonsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdAddonsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdAddonsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdAddonsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdAddonsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdAddonsProviderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
) {
  return [
    'users',
    '/users/{user_id}/addons/{provider}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdAddonsProviderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdAddonsProviderIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdAddonsProviderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdAddonsProviderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdAddonsProviderIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdAddonsProviderAccountsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
) {
  return [
    'users',
    '/users/{user_id}/addons/{provider}/accounts/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdAddonsProviderAccountsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdAddonsProviderAccountsIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .addons(toValue(params2))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdAddonsProviderAccountsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdAddonsProviderAccountsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdAddonsProviderAccountsIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .addons(toValue(params2))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0]
  >,
) {
  return [
    'users',
    '/users/{user_id}/addons/{provider}/accounts/{account_id}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .addons(toValue(params2))
        .accounts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdAddonsProviderAccountsAccountIdIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .addons(toValue(params2))
          .accounts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdInstitutionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/institutions/', toValue(params)] as const
}

export function getUsersUserIdInstitutionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['institutions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdInstitutionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .institutions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdInstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdInstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdInstitutionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .institutions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdNodesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/nodes/', toValue(params)] as const
}

export function getUsersUserIdNodesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdNodesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdNodesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdPreprintsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/preprints/', toValue(params)] as const
}

export function getUsersUserIdPreprintsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['preprints']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdPreprintsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .preprints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdPreprintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdPreprintsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdPreprintsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .preprints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdRegistrationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{user_id}/registrations/', toValue(params)] as const
}

export function getUsersUserIdRegistrationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdRegistrationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdRegistrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdRegistrationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .registrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getViewOnlyLinksLinkIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
) {
  return ['view_only_links', '/view_only_links/{link_id}/', toValue(params)] as const
}

export function getViewOnlyLinksLinkIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
  options?: Parameters<ReturnType<typeof client.view_only_links>['get']>[0],
) {
  return {
    queryKey: computed(() => getViewOnlyLinksLinkIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .view_only_links(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useViewOnlyLinksLinkIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getViewOnlyLinksLinkIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getViewOnlyLinksLinkIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .view_only_links(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getViewOnlyLinksLinkIdNodesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
) {
  return ['view_only_links', '/view_only_links/{link_id}/nodes/', toValue(params)] as const
}

export function getViewOnlyLinksLinkIdNodesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
  options?: Parameters<ReturnType<typeof client.view_only_links>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getViewOnlyLinksLinkIdNodesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .view_only_links(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useViewOnlyLinksLinkIdNodesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.view_only_links>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getViewOnlyLinksLinkIdNodesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getViewOnlyLinksLinkIdNodesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .view_only_links(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikisWikiIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
) {
  return ['wikis', '/wikis/{wiki_id}/', toValue(params)] as const
}

export function getWikisWikiIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
  options?: Parameters<ReturnType<typeof client.wikis>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikisWikiIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wikis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikisWikiIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikisWikiIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikisWikiIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wikis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikisWikiIdContentIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
) {
  return ['wikis', '/wikis/{wiki_id}/content/', toValue(params)] as const
}

export function getWikisWikiIdContentIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
  options?: Parameters<ReturnType<typeof client.wikis>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikisWikiIdContentIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wikis(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikisWikiIdContentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wikis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikisWikiIdContentIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikisWikiIdContentIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wikis(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
