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

export function getDataStudioKey() {
  return ['data-studio'] as const
}

export function getPostDataStudioDataSource202609MutationKey() {
  return ['data-studio', '/data-studio/data-source/2026-09', 'POST'] as const
}

export function getPostDataStudioDataSource202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[0]
      options?: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataStudioDataSource202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-studio']['data-source']['2026-09'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDataStudioDataSource202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[0]
          options?: Parameters<(typeof client)['data-studio']['data-source']['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataStudioDataSource202609MutationOptions<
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

export function getDataStudioDataSource202609DatasourceIdQueryKey(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
) {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', params] as const
}

export function getDataStudioDataSource202609DatasourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataStudioDataSource202609DatasourceIdQueryKey>
  >({
    queryKey: getDataStudioDataSource202609DatasourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-studio']['data-source']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataStudioDataSource202609DatasourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataStudioDataSource202609DatasourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataStudioDataSource202609DatasourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataStudioDataSource202609DatasourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataStudioDataSource202609DatasourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataStudioDataSource202609DatasourceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDataStudioDataSource202609DatasourceIdMutationKey() {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', 'PUT'] as const
}

export function getPutDataStudioDataSource202609DatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataStudioDataSource202609DatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-studio']['data-source']
        ['2026-09'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['put']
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
  const mutationDefaults = getPutDataStudioDataSource202609DatasourceIdMutationOptions<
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

export function getDeleteDataStudioDataSource202609DatasourceIdMutationKey() {
  return ['data-studio', '/data-studio/data-source/2026-09/{datasourceId}', 'DELETE'] as const
}

export function getDeleteDataStudioDataSource202609DatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataStudioDataSource202609DatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-studio']['data-source']
        ['2026-09'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataStudioDataSource202609DatasourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['data-studio']['data-source']['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-studio']['data-source']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteDataStudioDataSource202609DatasourceIdMutationOptions<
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
