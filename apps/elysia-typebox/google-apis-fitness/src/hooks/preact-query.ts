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

export function getUserIdKey() {
  return ['{userId}'] as const
}

export function getUserIdDataSourcesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/dataSources', params, keyArgs] as const
}

export function getUserIdDataSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdDataSourcesQueryKey>
  >({
    queryKey: getUserIdDataSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).dataSources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdDataSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdDataSourcesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdDataSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdDataSourcesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdDataSourcesMutationKey() {
  return ['{userId}', '/{userId}/dataSources', 'POST'] as const
}

export function getPostUserIdDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).dataSources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdDataSourcesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserIdDataSourcesDataSourceIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
) {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', params, params2] as const
}

export function getUserIdDataSourcesDataSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdDataSourcesDataSourceIdQueryKey>
  >({
    queryKey: getUserIdDataSourcesDataSourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .dataSources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdDataSourcesDataSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdDataSourcesDataSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserIdDataSourcesDataSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdDataSourcesDataSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserIdDataSourcesDataSourceIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'PUT'] as const
}

export function getPutUserIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).dataSources(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserIdDataSourcesDataSourceIdMutationOptions<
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

export function getDeleteUserIdDataSourcesDataSourceIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'DELETE'] as const
}

export function getDeleteUserIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).dataSources(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserIdDataSourcesDataSourceIdMutationOptions<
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

export function getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/dataPointChanges',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserIdDataSourcesDataSourceIdDataPointChangesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey>
  >({
    queryKey: getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .dataSources(params2)
        .dataPointChanges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdDataSourcesDataSourceIdDataPointChanges<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdDataSourcesDataSourceIdDataPointChangesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserIdDataSourcesDataSourceIdDataPointChanges<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdDataSourcesDataSourceIdDataPointChangesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey>
  >({
    queryKey: getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .dataSources(params2)
        .datasets(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryOptions<TData, TError>(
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

export function useSuspenseUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryOptions<TData, TError>(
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

export function getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey() {
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    'DELETE',
  ] as const
}

export function getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .dataSources(params2)
        .datasets(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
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
  const mutationDefaults = getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}', 'PATCH'] as const
}

export function getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .dataSources(params2)
        .datasets(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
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
  const mutationDefaults = getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserIdDatasetAggregateMutationKey() {
  return ['{userId}', '/{userId}/dataset:aggregate', 'POST'] as const
}

export function getPostUserIdDatasetAggregateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdDatasetAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['dataset:aggregate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdDatasetAggregate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdDatasetAggregateMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdSessionsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/sessions', params, keyArgs] as const
}

export function getUserIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdSessionsQueryKey>
  >({
    queryKey: getUserIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdSessionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdSessionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserIdSessionsSessionIdMutationKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'PUT'] as const
}

export function getPutUserIdSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).sessions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserIdSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserIdSessionsSessionIdMutationKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'DELETE'] as const
}

export function getDeleteUserIdSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).sessions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserIdSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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
