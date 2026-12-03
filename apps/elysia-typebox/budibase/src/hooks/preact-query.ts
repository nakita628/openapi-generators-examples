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

export function getApplicationsKey() {
  return ['applications'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getQueriesKey() {
  return ['queries'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getTablesKey() {
  return ['tables'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getViewsKey() {
  return ['views'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getPostApplicationsMutationKey() {
  return ['applications', '/applications', 'POST'] as const
}

export function getPostApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applications.post>[0]
      options: Parameters<typeof client.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.applications.post>[0]
          options: Parameters<typeof client.applications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApplicationsAppIdQueryKey(params: Parameters<typeof client.applications>[0]) {
  return ['applications', '/applications/{appId}', params] as const
}

export function getApplicationsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsAppIdQueryKey>
  >({
    queryKey: getApplicationsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApplicationsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApplicationsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApplicationsAppIdMutationKey() {
  return ['applications', '/applications/{appId}', 'PUT'] as const
}

export function getPutApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.applications>['put']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApplicationsAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApplicationsAppIdMutationKey() {
  return ['applications', '/applications/{appId}', 'DELETE'] as const
}

export function getDeleteApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApplicationsAppIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApplicationsAppIdUnpublishMutationKey() {
  return ['applications', '/applications/{appId}/unpublish', 'POST'] as const
}

export function getPostApplicationsAppIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['unpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.applications>['unpublish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['unpublish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsAppIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsAppIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['unpublish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.applications>['unpublish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['unpublish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsAppIdUnpublishMutationOptions<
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

export function getPostApplicationsAppIdPublishMutationKey() {
  return ['applications', '/applications/{appId}/publish', 'POST'] as const
}

export function getPostApplicationsAppIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.applications>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsAppIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsAppIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.applications>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsAppIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function getPostApplicationsAppIdImportMutationKey() {
  return ['applications', '/applications/{appId}/import', 'POST'] as const
}

export function getPostApplicationsAppIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsAppIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsAppIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.applications>['import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsAppIdImportMutationOptions<TError, TOnMutateResult>(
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

export function getPostApplicationsAppIdExportMutationKey() {
  return ['applications', '/applications/{appId}/export', 'POST'] as const
}

export function getPostApplicationsAppIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsAppIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsAppIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.applications>['export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsAppIdExportMutationOptions<TError, TOnMutateResult>(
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

export function getPostApplicationsSearchMutationKey() {
  return ['applications', '/applications/search', 'POST'] as const
}

export function getPostApplicationsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applications.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applications.search.post>[0]
      options?: Parameters<typeof client.applications.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.applications.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.applications.search.post>[0]
          options?: Parameters<typeof client.applications.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostQueriesQueryIdMutationKey() {
  return ['queries', '/queries/{queryId}', 'POST'] as const
}

export function getPostQueriesQueryIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queries>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queries>['post']>[0]
      options: Parameters<ReturnType<typeof client.queries>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queries(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesQueryId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queries>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queries>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.queries>['post']>[0]
          options: Parameters<ReturnType<typeof client.queries>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueriesQueryIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueriesSearchMutationKey() {
  return ['queries', '/queries/search', 'POST'] as const
}

export function getPostQueriesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.queries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.queries.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.queries.search.post>[0]
      options: Parameters<typeof client.queries.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueriesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queries.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.queries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.queries.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.queries.search.post>[0]
          options: Parameters<typeof client.queries.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueriesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRolesAssignMutationKey() {
  return ['roles', '/roles/assign', 'POST'] as const
}

export function getPostRolesAssignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.assign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.assign.post>[0]
      options?: Parameters<typeof client.roles.assign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRolesAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.assign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.assign.post>[0]
          options?: Parameters<typeof client.roles.assign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRolesUnassignMutationKey() {
  return ['roles', '/roles/unassign', 'POST'] as const
}

export function getPostRolesUnassignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.unassign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.unassign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.unassign.post>[0]
      options?: Parameters<typeof client.roles.unassign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesUnassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.unassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRolesUnassign<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.unassign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.unassign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.unassign.post>[0]
          options?: Parameters<typeof client.roles.unassign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesUnassignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTablesTableIdRowsMutationKey() {
  return ['tables', '/tables/{tableId}/rows', 'POST'] as const
}

export function getPostTablesTableIdRowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['rows']['post']>[0]
      options: Parameters<ReturnType<typeof client.tables>['rows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesTableIdRowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).rows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTablesTableIdRows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tables>['rows']['post']>[0]
          options: Parameters<ReturnType<typeof client.tables>['rows']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTablesTableIdRowsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTablesTableIdRowsRowIdQueryKey(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
) {
  return ['tables', '/tables/{tableId}/rows/{rowId}', params, params2] as const
}

export function getTablesTableIdRowsRowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableIdRowsRowIdQueryKey>
  >({
    queryKey: getTablesTableIdRowsRowIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .rows(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTablesTableIdRowsRowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableIdRowsRowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTablesTableIdRowsRowIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesTableIdRowsRowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableIdRowsRowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTablesTableIdRowsRowIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTablesTableIdRowsRowIdMutationKey() {
  return ['tables', '/tables/{tableId}/rows/{rowId}', 'PUT'] as const
}

export function getPutTablesTableIdRowsRowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTablesTableIdRowsRowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).rows(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesTableIdRowsRowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTablesTableIdRowsRowIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTablesTableIdRowsRowIdMutationKey() {
  return ['tables', '/tables/{tableId}/rows/{rowId}', 'DELETE'] as const
}

export function getDeleteTablesTableIdRowsRowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTablesTableIdRowsRowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).rows(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTablesTableIdRowsRowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  params2: Parameters<ReturnType<typeof client.tables>['rows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.tables>['rows']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTablesTableIdRowsRowIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostTablesTableIdRowsSearchMutationKey() {
  return ['tables', '/tables/{tableId}/rows/search', 'POST'] as const
}

export function getPostTablesTableIdRowsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['rows']['search']['post']>[0]
      options: Parameters<ReturnType<typeof client.tables>['rows']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesTableIdRowsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).rows.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTablesTableIdRowsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['rows']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tables>['rows']['search']['post']>[0]
          options: Parameters<ReturnType<typeof client.tables>['rows']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTablesTableIdRowsSearchMutationOptions<TError, TOnMutateResult>(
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

export function getPostTablesMutationKey() {
  return ['tables', '/tables', 'POST'] as const
}

export function getPostTablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tables.post>[0]
      options: Parameters<typeof client.tables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTables<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tables.post>[0]
          options: Parameters<typeof client.tables.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTablesTableIdQueryKey(params: Parameters<typeof client.tables>[0]) {
  return ['tables', '/tables/{tableId}', params] as const
}

export function getTablesTableIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableIdQueryKey>
  >({
    queryKey: getTablesTableIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTablesTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTablesTableIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTablesTableIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTablesTableIdMutationKey() {
  return ['tables', '/tables/{tableId}', 'PUT'] as const
}

export function getPutTablesTableIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['put']>[0]
      options: Parameters<ReturnType<typeof client.tables>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTablesTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesTableId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tables>['put']>[0]
          options: Parameters<ReturnType<typeof client.tables>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTablesTableIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTablesTableIdMutationKey() {
  return ['tables', '/tables/{tableId}', 'DELETE'] as const
}

export function getDeleteTablesTableIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
      options: Parameters<ReturnType<typeof client.tables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTablesTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTablesTableId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
          options: Parameters<ReturnType<typeof client.tables>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTablesTableIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTablesSearchMutationKey() {
  return ['tables', '/tables/search', 'POST'] as const
}

export function getPostTablesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tables.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tables.search.post>[0]
      options: Parameters<typeof client.tables.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTablesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tables.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tables.search.post>[0]
          options: Parameters<typeof client.tables.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTablesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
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
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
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
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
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
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PUT'] as const
}

export function getPutUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersSearchMutationKey() {
  return ['users', '/users/search', 'POST'] as const
}

export function getPostUsersSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.search.post>[0]
      options?: Parameters<typeof client.users.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.users.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.search.post>[0]
          options?: Parameters<typeof client.users.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostViewsMutationKey() {
  return ['views', '/views', 'POST'] as const
}

export function getPostViewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.views.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.views.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.views.post>[0]
      options: Parameters<typeof client.views.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostViews<
  TError = Exclude<Awaited<ReturnType<typeof client.views.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.views.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.views.post>[0]
          options: Parameters<typeof client.views.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostViewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getViewsViewIdQueryKey(params: Parameters<typeof client.views>[0]) {
  return ['views', '/views/{viewId}', params] as const
}

export function getViewsViewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options: Parameters<ReturnType<typeof client.views>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsViewIdQueryKey>
  >({
    queryKey: getViewsViewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .views(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutViewsViewIdMutationKey() {
  return ['views', '/views/{viewId}', 'PUT'] as const
}

export function getPutViewsViewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.views>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.views>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.views>['put']>[0]
      options: Parameters<ReturnType<typeof client.views>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutViewsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutViewsViewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.views>['put']>[0]
          options: Parameters<ReturnType<typeof client.views>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutViewsViewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteViewsViewIdMutationKey() {
  return ['views', '/views/{viewId}', 'DELETE'] as const
}

export function getDeleteViewsViewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.views>['delete']>[0]
      options: Parameters<ReturnType<typeof client.views>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteViewsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteViewsViewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.views>['delete']>[0]
          options: Parameters<ReturnType<typeof client.views>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteViewsViewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostViewsSearchMutationKey() {
  return ['views', '/views/search', 'POST'] as const
}

export function getPostViewsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.views.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.views.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.views.search.post>[0]
      options: Parameters<typeof client.views.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostViewsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostViewsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.views.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.views.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.views.search.post>[0]
          options: Parameters<typeof client.views.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostViewsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostViewsViewIdRowsSearchMutationKey() {
  return ['views', '/views/{viewId}/rows/search', 'POST'] as const
}

export function getPostViewsViewIdRowsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.views>['rows']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.views>['rows']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.views>['rows']['search']['post']>[0]
      options: Parameters<ReturnType<typeof client.views>['rows']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostViewsViewIdRowsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views(params).rows.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostViewsViewIdRowsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.views>['rows']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['rows']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.views>['rows']['search']['post']>[0]
          options: Parameters<ReturnType<typeof client.views>['rows']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostViewsViewIdRowsSearchMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkspacesMutationKey() {
  return ['workspaces', '/workspaces', 'POST'] as const
}

export function getPostWorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workspaces.post>[0]
      options?: Parameters<typeof client.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workspaces.post>[0]
          options?: Parameters<typeof client.workspaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceIdQueryKey(params: Parameters<typeof client.workspaces>[0]) {
  return ['workspaces', '/workspaces/{workspaceId}', params] as const
}

export function getWorkspacesWorkspaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkspacesWorkspaceIdPublishMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/publish', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceIdPublishMutationOptions<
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

export function getPostWorkspacesWorkspaceIdUnpublishMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/unpublish', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['unpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['unpublish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['unpublish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['unpublish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['unpublish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['unpublish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceIdUnpublishMutationOptions<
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

export function getPostWorkspacesWorkspaceIdImportMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/import', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceIdImportMutationOptions<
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

export function getPostWorkspacesWorkspaceIdExportMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/export', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceIdExportMutationOptions<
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

export function getWorkspacesWorkspaceIdGroupsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspaceId}/groups', params] as const
}

export function getWorkspacesWorkspaceIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceIdGroupsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceIdGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkspacesSearchMutationKey() {
  return ['workspaces', '/workspaces/search', 'POST'] as const
}

export function getPostWorkspacesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workspaces.search.post>[0]
      options?: Parameters<typeof client.workspaces.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workspaces.search.post>[0]
          options?: Parameters<typeof client.workspaces.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
