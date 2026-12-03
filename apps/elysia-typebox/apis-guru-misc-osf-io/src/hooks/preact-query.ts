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

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useActionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddonsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddonsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useCitationsStylesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.citations.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitationsStylesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.citations.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCitationsStylesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCitationsStylesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.citations.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.citations.styles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitationsStylesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.citations.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCitationsStylesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.citations.styles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCitationsStylesStyleIdIndexQueryKey>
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
      ...getCitationsStylesStyleIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCitationsStylesStyleIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.citations.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCitationsStylesStyleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.citations.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCitationsStylesStyleIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useCollectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
        ReturnType<typeof getCollectionsCollectionIdIndexQueryKey>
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
      ...getCollectionsCollectionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdIndex<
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
        ReturnType<typeof getCollectionsCollectionIdIndexQueryKey>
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
      ...getCollectionsCollectionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function useDeleteCollectionsCollectionIdIndex<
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdCollectedMetadataIndexQueryKey>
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
      ...getCollectionsCollectionIdCollectedMetadataIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdCollectedMetadataIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdCollectedMetadataIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['collected_metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdCollectedMetadataIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostCollectionsCollectionIdCollectedMetadataIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>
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
          Awaited<ReturnType<ReturnType<typeof client.collections>['collected_metadata']['post']>>,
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
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdQueryKey>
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
      ...getCollectionsCollectionIdCollectedMetadataCgmIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdCollectedMetadataCgmId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostCollectionsCollectionIdCollectedMetadataCgmId<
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
  options?: {
    mutation?: Omit<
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

export function useDeleteCollectionsCollectionIdCollectedMetadataCgmId<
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
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryKey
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['collected_metadata']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryKey>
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
      ...getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedNodesQueryKey>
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
      ...getCollectionsCollectionIdLinkedNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdLinkedNodes<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdLinkedNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryKey>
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
      ...getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdLinkedNodesRelationshipsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdLinkedNodesRelationshipsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['post']>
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

export function useDeleteCollectionsCollectionIdLinkedNodesRelationshipsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.collections>['linked_nodes']['relationships']['delete']>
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedPreprintsIndexQueryKey>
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
      ...getCollectionsCollectionIdLinkedPreprintsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdLinkedPreprintsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdLinkedPreprintsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey>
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
      ...getCollectionsCollectionIdLinkedRegistrationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdLinkedRegistrationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['linked_registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionIdLinkedRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['linked_registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdLinkedRegistrationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      ...getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionIdLinkedRegistrationsRelationshipsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.collections>['linked_registrations']['relationships']['delete']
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

export function useCommentsCommentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsCommentIdIndexQueryKey>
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
      ...getCommentsCommentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommentsCommentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsCommentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommentsCommentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePutCommentsCommentIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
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

export function useDeleteCommentsCommentIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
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

export function useDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.draft_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.draft_registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft_registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDraftRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.draft_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.draft_registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.draft_registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.draft_registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDraftRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdIndexQueryKey>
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
      ...getDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsDraftIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function useDeleteDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    mutation?: Omit<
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

export function usePatchDraftRegistrationsDraftIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdContributorsIndexQueryKey>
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
      ...getDraftRegistrationsDraftIdContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsDraftIdContributorsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdContributorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDraftRegistrationsDraftIdContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostDraftRegistrationsDraftIdContributorsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.draft_registrations>['contributors']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.draft_registrations>['contributors']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.draft_registrations>['contributors']['post']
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
  params: Parameters<typeof client.draft_registrations>[0],
  params2: Parameters<ReturnType<typeof client.draft_registrations>['contributors']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getDraftRegistrationsDraftIdContributorsUserIdIndexQueryKey>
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
      ...getDraftRegistrationsDraftIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsDraftIdContributorsUserIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getDraftRegistrationsDraftIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdInstitutionsIndexQueryKey>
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
      ...getDraftRegistrationsDraftIdInstitutionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsDraftIdInstitutionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDraftRegistrationsDraftIdInstitutionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.draft_registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdSubjectsIndexQueryKey>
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
      ...getDraftRegistrationsDraftIdSubjectsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDraftRegistrationsDraftIdSubjectsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.draft_registrations>['subjects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDraftRegistrationsDraftIdSubjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.draft_registrations>['subjects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDraftRegistrationsDraftIdSubjectsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFilesFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePatchFilesFileIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsIndexQueryKey>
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
      ...getFilesFileIdVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdVersionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsVersionIdIndexQueryKey>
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
      ...getFilesFileIdVersionsVersionIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdVersionsVersionIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdVersionsVersionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdVersionsVersionIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useInstitutionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstitutionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstitutionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.institutions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstitutionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.institutions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdIndexQueryKey>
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
      ...getInstitutionsInstitutionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstitutionsInstitutionIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstitutionsInstitutionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.institutions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdNodesIndexQueryKey>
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
      ...getInstitutionsInstitutionIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstitutionsInstitutionIdNodesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstitutionsInstitutionIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.institutions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdRegistrationsIndexQueryKey>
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
      ...getInstitutionsInstitutionIdRegistrationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstitutionsInstitutionIdRegistrationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstitutionsInstitutionIdRegistrationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.institutions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdUsersIndexQueryKey>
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
      ...getInstitutionsInstitutionIdUsersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstitutionsInstitutionIdUsersIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.institutions>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionsInstitutionIdUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.institutions>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstitutionsInstitutionIdUsersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLicenseLicenseIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseLicenseIdIndexQueryKey>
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
      ...getLicenseLicenseIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLicenseLicenseIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseLicenseIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.license>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLicenseLicenseIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLicensesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicensesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicensesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicensesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLogsLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsLogIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsLogIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNodesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.nodes.post>[0]
          options?: Parameters<typeof client.nodes.post>[1]
        },
        TOnMutateResult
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

export function useNodesNodeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesNodeIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesNodeIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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

export function usePatchNodesNodeIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsIndexQueryKey>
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
      ...getNodesNodeIdAddonsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdAddonsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['addons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdAddonsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsProviderIndexQueryKey>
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
      ...getNodesNodeIdAddonsProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdAddonsProviderIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsProviderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdAddonsProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePatchNodesNodeIdAddonsProviderIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['addons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsProviderFoldersIndexQueryKey>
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
      ...getNodesNodeIdAddonsProviderFoldersIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdAddonsProviderFoldersIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdAddonsProviderFoldersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['addons']>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdAddonsProviderFoldersIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdChildrenIndexQueryKey>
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
      ...getNodesNodeIdChildrenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdChildrenIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdChildrenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdChildrenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostNodesNodeIdChildrenIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['children']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCitationIndexQueryKey>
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
      ...getNodesNodeIdCitationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdCitationIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['citation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCitationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['citation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdCitationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['citation']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCitationStyleIdIndexQueryKey>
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
      ...getNodesNodeIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdCitationStyleIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCitationStyleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['citation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCommentsIndexQueryKey>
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
      ...getNodesNodeIdCommentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdCommentsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdCommentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdCommentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostNodesNodeIdCommentsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdContributorsIndexQueryKey>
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
      ...getNodesNodeIdContributorsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdContributorsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdContributorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdContributorsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostNodesNodeIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['contributors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdContributorsUserIdIndexQueryKey>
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
      ...getNodesNodeIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdContributorsUserIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdContributorsUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function useDeleteNodesNodeIdContributorsUserIdIndex<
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
  options?: {
    mutation?: Omit<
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

export function usePatchNodesNodeIdContributorsUserIdIndex<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.nodes>['contributors']>['patch']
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdDraftRegistrationsIndexQueryKey>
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
      ...getNodesNodeIdDraftRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdDraftRegistrationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdDraftRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['draft_registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdDraftRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostNodesNodeIdDraftRegistrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['draft_registrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey>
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
      ...getNodesNodeIdDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdDraftRegistrationsDraftIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['draft_registrations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdDraftRegistrationsDraftIdIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getNodesNodeIdDraftRegistrationsDraftIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function useDeleteNodesNodeIdDraftRegistrationsDraftIdIndex<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function usePatchNodesNodeIdDraftRegistrationsDraftIdIndex<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesIndexQueryKey>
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
      ...getNodesNodeIdFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdFilesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']['providers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProvidersProviderIndexQueryKey>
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
      ...getNodesNodeIdFilesProvidersProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdFilesProvidersProviderIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']['providers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProvidersProviderIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getNodesNodeIdFilesProvidersProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProviderIndexQueryKey>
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
      ...getNodesNodeIdFilesProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdFilesProviderIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProviderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdFilesProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nodes>['files']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProviderPathIndexQueryKey>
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
      ...getNodesNodeIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdFilesProviderPathIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdFilesProviderPathIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nodes>['files']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdForksIndexQueryKey>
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
      ...getNodesNodeIdForksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdForksIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdForksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdForksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostNodesNodeIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdIdentifiersIndexQueryKey>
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
      ...getNodesNodeIdIdentifiersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdIdentifiersIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['identifiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdIdentifiersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['identifiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdIdentifiersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdInstitutionsIndexQueryKey>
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
      ...getNodesNodeIdInstitutionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdInstitutionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdInstitutionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdLinkedNodesIndexQueryKey>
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
      ...getNodesNodeIdLinkedNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdLinkedNodesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdLinkedNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdLinkedNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdLogsIndexQueryKey>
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
      ...getNodesNodeIdLogsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdLogsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdLogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdLogsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdPreprintsIndexQueryKey>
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
      ...getNodesNodeIdPreprintsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdPreprintsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdPreprintsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdRegistrationsIndexQueryKey>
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
      ...getNodesNodeIdRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdRegistrationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdViewOnlyLinksIndexQueryKey>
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
      ...getNodesNodeIdViewOnlyLinksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdViewOnlyLinksIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['view_only_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdViewOnlyLinksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['view_only_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdViewOnlyLinksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['view_only_links']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey>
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
      ...getNodesNodeIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdViewOnlyLinksLinkIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdViewOnlyLinksLinkIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['view_only_links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdWikisIndexQueryKey>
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
      ...getNodesNodeIdWikisIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdWikisIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdWikisIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdWikisIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePreprintProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.preprint_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprint_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.preprint_providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprint_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPreprintProvidersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePreprintProvidersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.preprint_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprint_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.preprint_providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprint_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPreprintProvidersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.preprint_providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdIndexQueryKey>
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
      ...getPreprintProvidersPreprintProviderIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintProvidersPreprintProviderIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintProvidersPreprintProviderIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprint_providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey>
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
      ...getPreprintProvidersPreprintProviderIdLicensesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintProvidersPreprintProviderIdLicensesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdLicensesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintProvidersPreprintProviderIdLicensesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprint_providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey>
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
      ...getPreprintProvidersPreprintProviderIdPreprintsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintProvidersPreprintProviderIdPreprintsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintProvidersPreprintProviderIdPreprintsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprint_providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey>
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
      ...getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintProvidersPreprintProviderIdTaxonomiesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprint_providers>['taxonomies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintProvidersPreprintProviderIdTaxonomiesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePreprintsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPreprintsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePreprintsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.preprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.preprints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.preprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPreprintsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.preprints.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.preprints.post>[0]
          options?: Parameters<typeof client.preprints.post>[1]
        },
        TOnMutateResult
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

export function usePreprintsPreprintIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdIndexQueryKey>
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
      ...getPreprintsPreprintIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePatchPreprintsPreprintIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.preprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdBibliographicContributorsIndexQueryKey>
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
      ...getPreprintsPreprintIdBibliographicContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdBibliographicContributorsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.preprints>['bibliographic_contributors']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdBibliographicContributorsIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdBibliographicContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdCitationIndexQueryKey>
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
      ...getPreprintsPreprintIdCitationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdCitationIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['citation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdCitationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['citation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdCitationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['citation']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdCitationStyleIdIndexQueryKey>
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
      ...getPreprintsPreprintIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdCitationStyleIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdCitationStyleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['citation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdCitationStyleIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.preprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdContributorsIndexQueryKey>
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
      ...getPreprintsPreprintIdContributorsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdContributorsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdContributorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preprints>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdContributorsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostPreprintsPreprintIdContributorsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preprints>['contributors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.preprints>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.preprints>[0],
  params2: Parameters<ReturnType<typeof client.preprints>['contributors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdContributorsUserIdIndexQueryKey>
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
      ...getPreprintsPreprintIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreprintsPreprintIdContributorsUserIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreprintsPreprintIdContributorsUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preprints>['contributors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreprintsPreprintIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRegistrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegistrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.registrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdIndexQueryKey>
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
      ...getRegistrationsRegistrationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePatchRegistrationsRegistrationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdChildrenIndexQueryKey>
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
      ...getRegistrationsRegistrationIdChildrenIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdChildrenIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdChildrenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdChildrenIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCitationsIndexQueryKey>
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
      ...getRegistrationsRegistrationIdCitationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdCitationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['citations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCitationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['citations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdCitationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['citations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey>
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
      ...getRegistrationsRegistrationIdCitationsCitationIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdCitationsCitationIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCitationsCitationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['citations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdCitationsCitationIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCommentsIndexQueryKey>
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
      ...getRegistrationsRegistrationIdCommentsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdCommentsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdCommentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdCommentsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdContributorsIndexQueryKey>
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
      ...getRegistrationsRegistrationIdContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdContributorsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['contributors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdContributorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['contributors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdContributorsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['contributors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey>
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
      ...getRegistrationsRegistrationIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdContributorsUserIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.registrations>['contributors']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdContributorsUserIdIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdContributorsUserIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdFilesIndexQueryKey>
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
      ...getRegistrationsRegistrationIdFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdFilesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdFilesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdFilesProviderIndexQueryKey>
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
      ...getRegistrationsRegistrationIdFilesProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdFilesProviderIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdFilesProviderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdFilesProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['files']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.registrations>['files']>>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRegistrationsRegistrationIdFilesProviderPathIndexQueryKey>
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
      ...getRegistrationsRegistrationIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdFilesProviderPathIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdFilesProviderPathIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdForksIndexQueryKey>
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
      ...getRegistrationsRegistrationIdForksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdForksIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdForksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdForksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePostRegistrationsRegistrationIdForksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrations>['forks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdIdentifiersIndexQueryKey>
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
      ...getRegistrationsRegistrationIdIdentifiersIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdIdentifiersIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['identifiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdIdentifiersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['identifiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdIdentifiersIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdInstitutionsIndexQueryKey>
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
      ...getRegistrationsRegistrationIdInstitutionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdInstitutionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdInstitutionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdLinkedNodesIndexQueryKey>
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
      ...getRegistrationsRegistrationIdLinkedNodesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdLinkedNodesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['linked_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdLinkedNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['linked_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdLinkedNodesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdLogsIndexQueryKey>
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
      ...getRegistrationsRegistrationIdLogsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdLogsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdLogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdLogsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey>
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
      ...getRegistrationsRegistrationIdViewOnlyLinksIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdViewOnlyLinksIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['view_only_links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['view_only_links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdViewOnlyLinksIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  params2: Parameters<ReturnType<typeof client.registrations>['view_only_links']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryKey>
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
      ...getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdViewOnlyLinksLinkIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdWikisIndexQueryKey>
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
      ...getRegistrationsRegistrationIdWikisIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrationsRegistrationIdWikisIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrations>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationsRegistrationIdWikisIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrations>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrationsRegistrationIdWikisIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSchemaResponsesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema_responses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemaResponsesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema_responses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema_responses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema_responses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemaResponsesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schema_responses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schema_responses.post>[0]
          options?: Parameters<typeof client.schema_responses.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdQueryKey>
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
      ...getSchemaResponsesSchemaResponseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesSchemaResponseId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSchemaResponsesSchemaResponseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function useDeleteSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    mutation?: Omit<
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

export function usePatchSchemaResponsesSchemaResponseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsIndexQueryKey>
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
      ...getSchemaResponsesSchemaResponseIdActionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesSchemaResponseIdActionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSchemaResponsesSchemaResponseIdActionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostSchemaResponsesSchemaResponseIdActionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schema_responses>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['actions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey>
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
      ...getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.schema_responses>['actions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.schema_responses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey>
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
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesSchemaResponseIdSchemaBlocksIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.schema_responses>[0],
  params2: Parameters<ReturnType<typeof client.schema_responses>['schema_blocks']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryKey
        >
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
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSchemasRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schemas.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schemas.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemasRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchemasRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schemas.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schemas.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schemas.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemasRegistrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.schemas.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasRegistrationsRegistrationSchemaIdQueryKey>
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
      ...getSchemasRegistrationsRegistrationSchemaIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchemasRegistrationsRegistrationSchemaId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schemas.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchemasRegistrationsRegistrationSchemaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSchemasRegistrationsRegistrationSchemaIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTaxonomiesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxonomiesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxonomiesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxonomiesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTaxonomiesTaxonomyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxonomies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesTaxonomyIdIndexQueryKey>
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
      ...getTaxonomiesTaxonomyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaxonomiesTaxonomyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxonomies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesTaxonomyIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaxonomiesTaxonomyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUsersUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePatchUsersUserIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsIndexQueryKey>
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
      ...getUsersUserIdAddonsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdAddonsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['addons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdAddonsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsProviderIndexQueryKey>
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
      ...getUsersUserIdAddonsProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdAddonsProviderIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsProviderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdAddonsProviderIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsProviderAccountsIndexQueryKey>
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
      ...getUsersUserIdAddonsProviderAccountsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdAddonsProviderAccountsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdAddonsProviderAccountsIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getUsersUserIdAddonsProviderAccountsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['addons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['addons']>['accounts']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryKey>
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
      ...getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdAddonsProviderAccountsAccountIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getUsersUserIdAddonsProviderAccountsAccountIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdInstitutionsIndexQueryKey>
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
      ...getUsersUserIdInstitutionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdInstitutionsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['institutions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdInstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['institutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdInstitutionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdNodesIndexQueryKey>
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
      ...getUsersUserIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdNodesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPreprintsIndexQueryKey>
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
      ...getUsersUserIdPreprintsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdPreprintsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['preprints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPreprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['preprints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdPreprintsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdRegistrationsIndexQueryKey>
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
      ...getUsersUserIdRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdRegistrationsIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdRegistrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdRegistrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.view_only_links>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewOnlyLinksLinkIdIndexQueryKey>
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
      ...getViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseViewOnlyLinksLinkIdIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.view_only_links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewOnlyLinksLinkIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getViewOnlyLinksLinkIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.view_only_links>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewOnlyLinksLinkIdNodesIndexQueryKey>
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
      ...getViewOnlyLinksLinkIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseViewOnlyLinksLinkIdNodesIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.view_only_links>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewOnlyLinksLinkIdNodesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.view_only_links>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getViewOnlyLinksLinkIdNodesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useWikisWikiIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wikis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikisWikiIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikisWikiIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikisWikiIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wikis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wikis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikisWikiIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikisWikiIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.wikis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikisWikiIdContentIndexQueryKey>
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
      ...getWikisWikiIdContentIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikisWikiIdContentIndex<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wikis>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikisWikiIdContentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wikis>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikisWikiIdContentIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
