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

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsHubdb202609TablesQueryKey(
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables', keyArgs] as const
}

export function getCmsHubdb202609TablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09'].tables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609Tables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsHubdb202609TablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609Tables<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsHubdb202609TablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsHubdb202609TablesMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables', 'POST'] as const
}

export function getPostCmsHubdb202609TablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[0]
      options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09'].tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609Tables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[0]
          options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsHubdb202609TablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsHubdb202609TablesDraftQueryKey(
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/draft', keyArgs] as const
}

export function getCmsHubdb202609TablesDraftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesDraftQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesDraftQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09'].tables.draft.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesDraft<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsHubdb202609TablesDraftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesDraft<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsHubdb202609TablesDraftQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCmsHubdb202609TablesTableIdOrNameQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}', 'DELETE'] as const
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsHubdb202609TablesTableIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09'].tables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsHubdb202609TablesTableIdOrName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']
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
  const mutationDefaults = getDeleteCmsHubdb202609TablesTableIdOrNameMutationOptions<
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

export function getCmsHubdb202609TablesTableIdOrNameDraftQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameDraftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameDraftQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCmsHubdb202609TablesTableIdOrNameDraftMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft', 'PATCH'] as const
}

export function getPatchCmsHubdb202609TablesTableIdOrNameDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsHubdb202609TablesTableIdOrNameDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsHubdb202609TablesTableIdOrNameDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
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
  const mutationDefaults = getPatchCmsHubdb202609TablesTableIdOrNameDraftMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameDraftCloneMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/clone', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameDraftCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameDraftCloneMutationOptions<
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

export function getCmsHubdb202609TablesTableIdOrNameDraftExportQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/export', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameDraftExportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftExportQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameDraftExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameDraftExport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameDraftExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameDraftExport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameDraftExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameDraftExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftImportMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/import', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameDraftImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftImport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameDraftImportMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameDraftPublishMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/publish', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameDraftPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftPublish<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameDraftPublishMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameDraftResetMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/reset', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameDraftResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .draft.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameDraftResetMutationOptions<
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

export function getCmsHubdb202609TablesTableIdOrNameExportQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/export', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameExportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameExportQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameExport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameExport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameExportQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsHubdb202609TablesTableIdOrNameRowsQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameRowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameRowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameRows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameRows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameRowsMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/batch/read', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['batch']['read']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['batch']['read']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadMutationOptions<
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

export function getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft', params, keyArgs] as const
}

export function getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameRowsDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameRowsDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/clone',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['clone']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['clone']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['clone']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['clone']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/create',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['create']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['create']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['create']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/purge',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['purge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['purge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['purge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['purge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['purge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['purge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['purge']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['purge']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/read', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['read']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['read']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['read']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/replace',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['replace']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['replace']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['replace']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['replace']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/update',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows.draft.batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['update']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateMutationOptions<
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

export function getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameRowsRowId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameRowsRowId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsRowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryKey>
  >({
    queryKey: getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'PUT'] as const
}

export function getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .draft.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['put']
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
  const mutationDefaults = getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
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

export function getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'DELETE'] as const
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .draft.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['delete']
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
  const mutationDefaults = getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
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

export function getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'PATCH'] as const
}

export function getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['patch']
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
  const mutationDefaults = getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft/clone',
    'POST',
  ] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['clone']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .rows(params2)
        .draft.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['clone']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['clone']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['clone']['post']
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
    getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneMutationOptions<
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

export function getPostCmsHubdb202609TablesTableIdOrNameUnpublishMutationKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/unpublish', 'POST'] as const
}

export function getPostCmsHubdb202609TablesTableIdOrNameUnpublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsHubdb202609TablesTableIdOrNameUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsHubdb202609TablesTableIdOrNameUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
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
  const mutationDefaults = getPostCmsHubdb202609TablesTableIdOrNameUnpublishMutationOptions<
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

export function getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdMutationKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/versions/{versionId}',
    'DELETE',
  ] as const
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.hubdb['2026-09']
        .tables(params)
        .versions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
            >['delete']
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
    getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdMutationOptions<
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
