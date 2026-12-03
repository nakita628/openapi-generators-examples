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

export function getAnnotationLayerKey() {
  return ['annotation_layer'] as const
}

export function getAsyncEventKey() {
  return ['async_event'] as const
}

export function getCachekeyKey() {
  return ['cachekey'] as const
}

export function getChartKey() {
  return ['chart'] as const
}

export function getCssTemplateKey() {
  return ['css_template'] as const
}

export function getDashboardKey() {
  return ['dashboard'] as const
}

export function getDatabaseKey() {
  return ['database'] as const
}

export function getDatasetKey() {
  return ['dataset'] as const
}

export function getLogKey() {
  return ['log'] as const
}

export function getMenuKey() {
  return ['menu'] as const
}

export function getOpenapiKey() {
  return ['openapi'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getSavedQueryKey() {
  return ['saved_query'] as const
}

export function getSecurityKey() {
  return ['security'] as const
}

export function getAnnotationLayerIndexQueryKey(
  options?: Parameters<typeof client.annotation_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/', keyArgs] as const
}

export function getAnnotationLayerIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.get>>['error'], null>,
>(options?: Parameters<typeof client.annotation_layer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerIndexQueryKey>
  >({
    queryKey: getAnnotationLayerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotation_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnnotationLayerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnnotationLayerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnnotationLayerIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/', 'POST'] as const
}

export function getPostAnnotationLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.annotation_layer.post>[0]
      options?: Parameters<typeof client.annotation_layer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.annotation_layer.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.annotation_layer.post>[0]
          options?: Parameters<typeof client.annotation_layer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnnotationLayerIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnnotationLayerIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/', 'DELETE'] as const
}

export function getDeleteAnnotationLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.annotation_layer.delete>[0]
      options?: Parameters<typeof client.annotation_layer.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.annotation_layer.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.annotation_layer.delete>[0]
          options?: Parameters<typeof client.annotation_layer.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnnotationLayerIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnnotationLayerInfoQueryKey(
  options?: Parameters<typeof client.annotation_layer._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/_info', keyArgs] as const
}

export function getAnnotationLayerInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer._info.get>>['error'], null>,
>(options?: Parameters<typeof client.annotation_layer._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerInfoQueryKey>
  >({
    queryKey: getAnnotationLayerInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotation_layer._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnnotationLayerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnnotationLayerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnnotationLayerRelatedColumnNameQueryKey(
  params: Parameters<typeof client.annotation_layer.related>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/related/{column_name}', params, keyArgs] as const
}

export function getAnnotationLayerRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer.related>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerRelatedColumnNameQueryKey>
  >({
    queryKey: getAnnotationLayerRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotation_layer
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationLayerRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationLayerRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationLayerPkQueryKey(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/{pk}', params, keyArgs] as const
}

export function getAnnotationLayerPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerPkQueryKey>
  >({
    queryKey: getAnnotationLayerPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .annotation_layer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnnotationLayerPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnnotationLayerPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAnnotationLayerPkMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}', 'PUT'] as const
}

export function getPutAnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.annotation_layer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.annotation_layer>['put']>[0]
          options?: Parameters<ReturnType<typeof client.annotation_layer>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnnotationLayerPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnnotationLayerPkMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}', 'DELETE'] as const
}

export function getDeleteAnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAnnotationLayerPkMutationOptions<TError, TOnMutateResult>(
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

export function getAnnotationLayerPkAnnotationIndexQueryKey(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/', params, keyArgs] as const
}

export function getAnnotationLayerPkAnnotationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerPkAnnotationIndexQueryKey>
  >({
    queryKey: getAnnotationLayerPkAnnotationIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .annotation_layer(params)
        .annotation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerPkAnnotationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkAnnotationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationLayerPkAnnotationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerPkAnnotationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkAnnotationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationLayerPkAnnotationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnnotationLayerPkAnnotationIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/', 'POST'] as const
}

export function getPostAnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(params).annotation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[0]
          options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnnotationLayerPkAnnotationIndexMutationOptions<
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

export function getDeleteAnnotationLayerPkAnnotationIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/', 'DELETE'] as const
}

export function getDeleteAnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(params).annotation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.annotation_layer>['annotation']['delete']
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
  const mutationDefaults = getDeleteAnnotationLayerPkAnnotationIndexMutationOptions<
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

export function getAnnotationLayerPkAnnotationAnnotationIdQueryKey(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'annotation_layer',
    '/annotation_layer/{pk}/annotation/{annotation_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAnnotationLayerPkAnnotationAnnotationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationLayerPkAnnotationAnnotationIdQueryKey>
  >({
    queryKey: getAnnotationLayerPkAnnotationAnnotationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .annotation_layer(params)
        .annotation(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationLayerPkAnnotationAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkAnnotationAnnotationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationLayerPkAnnotationAnnotationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationLayerPkAnnotationAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationLayerPkAnnotationAnnotationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationLayerPkAnnotationAnnotationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/{annotation_id}', 'PUT'] as const
}

export function getPutAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(params)
        .annotation(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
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
  const mutationDefaults = getPutAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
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

export function getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return [
    'annotation_layer',
    '/annotation_layer/{pk}/annotation/{annotation_id}',
    'DELETE',
  ] as const
}

export function getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(params)
        .annotation(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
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
  const mutationDefaults = getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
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

export function getAsyncEventIndexQueryKey(options?: Parameters<typeof client.async_event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['async_event', '/async_event/', keyArgs] as const
}

export function getAsyncEventIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async_event.get>>['error'], null>,
>(options?: Parameters<typeof client.async_event.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAsyncEventIndexQueryKey>
  >({
    queryKey: getAsyncEventIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.async_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAsyncEventIndex<
  TData = Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async_event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsyncEventIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.async_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAsyncEventIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAsyncEventIndex<
  TData = Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async_event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsyncEventIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.async_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAsyncEventIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCachekeyInvalidateMutationKey() {
  return ['cachekey', '/cachekey/invalidate', 'POST'] as const
}

export function getPostCachekeyInvalidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cachekey.invalidate.post>[0]
      options?: Parameters<typeof client.cachekey.invalidate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCachekeyInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cachekey.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCachekeyInvalidate<
  TError = Exclude<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cachekey.invalidate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cachekey.invalidate.post>[0]
          options?: Parameters<typeof client.cachekey.invalidate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCachekeyInvalidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartIndexQueryKey(options?: Parameters<typeof client.chart.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/', keyArgs] as const
}

export function getChartIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(options?: Parameters<typeof client.chart.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartIndexQueryKey>
  >({
    queryKey: getChartIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChartIndexMutationKey() {
  return ['chart', '/chart/', 'POST'] as const
}

export function getPostChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.post>[0]
      options?: Parameters<typeof client.chart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chart.post>[0]
          options?: Parameters<typeof client.chart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChartIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChartIndexMutationKey() {
  return ['chart', '/chart/', 'DELETE'] as const
}

export function getDeleteChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chart.delete>[0]
      options?: Parameters<typeof client.chart.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chart.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chart.delete>[0]
          options?: Parameters<typeof client.chart.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChartIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartInfoQueryKey(options?: Parameters<typeof client.chart._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/_info', keyArgs] as const
}

export function getChartInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart._info.get>>['error'], null>,
>(options?: Parameters<typeof client.chart._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartInfoQueryKey>
  >({
    queryKey: getChartInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartInfo<
  TData = Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartInfo<
  TData = Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChartDataMutationKey() {
  return ['chart', '/chart/data', 'POST'] as const
}

export function getPostChartDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.data.post>[0]
      options?: Parameters<typeof client.chart.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartData<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chart.data.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chart.data.post>[0]
          options?: Parameters<typeof client.chart.data.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChartDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartDataCacheKeyQueryKey(params: Parameters<typeof client.chart.data>[0]) {
  return ['chart', '/chart/data/{cache_key}', params] as const
}

export function getChartDataCacheKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart.data>[0],
  options?: Parameters<ReturnType<typeof client.chart.data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartDataCacheKeyQueryKey>
  >({
    queryKey: getChartDataCacheKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart
        .data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartDataCacheKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart.data>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartDataCacheKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartDataCacheKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartDataCacheKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart.data>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartDataCacheKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartDataCacheKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartExportIndexQueryKey(
  options?: Parameters<typeof client.chart.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/export/', keyArgs] as const
}

export function getChartExportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.export.get>>['error'], null>,
>(options?: Parameters<typeof client.chart.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartExportIndexQueryKey>
  >({
    queryKey: getChartExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.chart.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/favorite_status/', keyArgs] as const
}

export function getChartFavoriteStatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.favorite_status.get>>['error'], null>,
>(options?: Parameters<typeof client.chart.favorite_status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chart.favorite_status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartFavoriteStatusIndexQueryKey>
  >({
    queryKey: getChartFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartFavoriteStatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartFavoriteStatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChartImportIndexMutationKey() {
  return ['chart', '/chart/import/', 'POST'] as const
}

export function getPostChartImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.import.post>[0]
      options?: Parameters<typeof client.chart.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chart.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chart.import.post>[0]
          options?: Parameters<typeof client.chart.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChartImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartRelatedColumnNameQueryKey(
  params: Parameters<typeof client.chart.related>[0],
  options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/related/{column_name}', params, keyArgs] as const
}

export function getChartRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart.related>[0],
  options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartRelatedColumnNameQueryKey>
  >({
    queryKey: getChartRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartPkQueryKey(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}', params, keyArgs] as const
}

export function getChartPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartPkQueryKey>
  >({
    queryKey: getChartPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chart(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChartPkMutationKey() {
  return ['chart', '/chart/{pk}', 'PUT'] as const
}

export function getPutChartPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.chart>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chart>['put']>[0]
      options?: Parameters<ReturnType<typeof client.chart>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChartPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.chart>['put']>[0]
          options?: Parameters<ReturnType<typeof client.chart>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChartPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChartPkMutationKey() {
  return ['chart', '/chart/{pk}', 'DELETE'] as const
}

export function getDeleteChartPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chart>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.chart>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChartPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.chart>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.chart>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChartPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartPkCacheScreenshotIndexQueryKey(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}/cache_screenshot/', params, keyArgs] as const
}

export function getChartPkCacheScreenshotIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartPkCacheScreenshotIndexQueryKey>
  >({
    queryKey: getChartPkCacheScreenshotIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chart(params)
        .cache_screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartPkCacheScreenshotIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkCacheScreenshotIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartPkCacheScreenshotIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartPkCacheScreenshotIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkCacheScreenshotIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartPkCacheScreenshotIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartPkDataIndexQueryKey(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}/data/', params, keyArgs] as const
}

export function getChartPkDataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartPkDataIndexQueryKey>
  >({
    queryKey: getChartPkDataIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chart(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartPkDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkDataIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartPkDataIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartPkDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkDataIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartPkDataIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartPkScreenshotDigestIndexQueryKey(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['screenshot']>[0],
) {
  return ['chart', '/chart/{pk}/screenshot/{digest}/', params, params2] as const
}

export function getChartPkScreenshotDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['screenshot']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartPkScreenshotDigestIndexQueryKey>
  >({
    queryKey: getChartPkScreenshotDigestIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chart(params)
        .screenshot(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartPkScreenshotDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['screenshot']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkScreenshotDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartPkScreenshotDigestIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartPkScreenshotDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['screenshot']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkScreenshotDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartPkScreenshotDigestIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartPkThumbnailDigestIndexQueryKey(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['thumbnail']>[0],
) {
  return ['chart', '/chart/{pk}/thumbnail/{digest}/', params, params2] as const
}

export function getChartPkThumbnailDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['thumbnail']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartPkThumbnailDigestIndexQueryKey>
  >({
    queryKey: getChartPkThumbnailDigestIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chart(params)
        .thumbnail(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['thumbnail']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkThumbnailDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartPkThumbnailDigestIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.chart>[0],
  params2: Parameters<ReturnType<typeof client.chart>['thumbnail']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartPkThumbnailDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartPkThumbnailDigestIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCssTemplateIndexQueryKey(
  options?: Parameters<typeof client.css_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/', keyArgs] as const
}

export function getCssTemplateIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.get>>['error'], null>,
>(options?: Parameters<typeof client.css_template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCssTemplateIndexQueryKey>
  >({
    queryKey: getCssTemplateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.css_template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCssTemplateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCssTemplateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCssTemplateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCssTemplateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCssTemplateIndexMutationKey() {
  return ['css_template', '/css_template/', 'POST'] as const
}

export function getPostCssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.css_template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.css_template.post>[0]
      options?: Parameters<typeof client.css_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.css_template.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.css_template.post>[0]
          options?: Parameters<typeof client.css_template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCssTemplateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCssTemplateIndexMutationKey() {
  return ['css_template', '/css_template/', 'DELETE'] as const
}

export function getDeleteCssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.css_template.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.css_template.delete>[0]
      options?: Parameters<typeof client.css_template.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.css_template.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.css_template.delete>[0]
          options?: Parameters<typeof client.css_template.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCssTemplateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCssTemplateInfoQueryKey(
  options?: Parameters<typeof client.css_template._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/_info', keyArgs] as const
}

export function getCssTemplateInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template._info.get>>['error'], null>,
>(options?: Parameters<typeof client.css_template._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.css_template._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCssTemplateInfoQueryKey>
  >({
    queryKey: getCssTemplateInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.css_template._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCssTemplateInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.css_template._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCssTemplateInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCssTemplateInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.css_template._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCssTemplateInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCssTemplateRelatedColumnNameQueryKey(
  params: Parameters<typeof client.css_template.related>[0],
  options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/related/{column_name}', params, keyArgs] as const
}

export function getCssTemplateRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template.related>[0],
  options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCssTemplateRelatedColumnNameQueryKey>
  >({
    queryKey: getCssTemplateRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.css_template
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCssTemplateRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCssTemplateRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCssTemplateRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplateRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCssTemplateRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCssTemplatePkQueryKey(
  params: Parameters<typeof client.css_template>[0],
  options?: Parameters<ReturnType<typeof client.css_template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/{pk}', params, keyArgs] as const
}

export function getCssTemplatePkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template>[0],
  options?: Parameters<ReturnType<typeof client.css_template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCssTemplatePkQueryKey>
  >({
    queryKey: getCssTemplatePkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .css_template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCssTemplatePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplatePkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCssTemplatePkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCssTemplatePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.css_template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssTemplatePkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCssTemplatePkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCssTemplatePkMutationKey() {
  return ['css_template', '/css_template/{pk}', 'PUT'] as const
}

export function getPutCssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.css_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.css_template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.css_template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.css_template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.css_template>['put']>[0]
          options?: Parameters<ReturnType<typeof client.css_template>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCssTemplatePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCssTemplatePkMutationKey() {
  return ['css_template', '/css_template/{pk}', 'DELETE'] as const
}

export function getDeleteCssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.css_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.css_template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.css_template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.css_template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.css_template>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.css_template>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCssTemplatePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardIndexQueryKey(options?: Parameters<typeof client.dashboard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/', keyArgs] as const
}

export function getDashboardIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardIndexQueryKey>
  >({
    queryKey: getDashboardIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDashboardIndexMutationKey() {
  return ['dashboard', '/dashboard/', 'POST'] as const
}

export function getPostDashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard.post>[0]
      options?: Parameters<typeof client.dashboard.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dashboard.post>[0]
          options?: Parameters<typeof client.dashboard.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDashboardIndexMutationKey() {
  return ['dashboard', '/dashboard/', 'DELETE'] as const
}

export function getDeleteDashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dashboard.delete>[0]
      options?: Parameters<typeof client.dashboard.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.dashboard.delete>[0]
          options?: Parameters<typeof client.dashboard.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDashboardIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardInfoQueryKey(
  options?: Parameters<typeof client.dashboard._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/_info', keyArgs] as const
}

export function getDashboardInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard._info.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboard._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardInfoQueryKey>
  >({
    queryKey: getDashboardInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboard._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboardInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDashboardExportIndexQueryKey(
  options?: Parameters<typeof client.dashboard.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/export/', keyArgs] as const
}

export function getDashboardExportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.export.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboard.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardExportIndexQueryKey>
  >({
    queryKey: getDashboardExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboard.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboardExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDashboardFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.dashboard.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/favorite_status/', keyArgs] as const
}

export function getDashboardFavoriteStatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboard.favorite_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardFavoriteStatusIndexQueryKey>
  >({
    queryKey: getDashboardFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboard.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardFavoriteStatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardFavoriteStatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDashboardImportIndexMutationKey() {
  return ['dashboard', '/dashboard/import/', 'POST'] as const
}

export function getPostDashboardImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard.import.post>[0]
      options?: Parameters<typeof client.dashboard.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboard.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dashboard.import.post>[0]
          options?: Parameters<typeof client.dashboard.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardRelatedColumnNameQueryKey(
  params: Parameters<typeof client.dashboard.related>[0],
  options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/related/{column_name}', params, keyArgs] as const
}

export function getDashboardRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard.related>[0],
  options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardRelatedColumnNameQueryKey>
  >({
    queryKey: getDashboardRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboard
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDashboardIdOrSlugQueryKey(params: Parameters<typeof client.dashboard>[0]) {
  return ['dashboard', '/dashboard/{id_or_slug}', params] as const
}

export function getDashboardIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.dashboard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardIdOrSlugQueryKey>
  >({
    queryKey: getDashboardIdOrSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardIdOrSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboardIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardIdOrSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDashboardIdOrSlugChartsQueryKey(params: Parameters<typeof client.dashboard>[0]) {
  return ['dashboard', '/dashboard/{id_or_slug}/charts', params] as const
}

export function getDashboardIdOrSlugChartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.dashboard>['charts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardIdOrSlugChartsQueryKey>
  >({
    queryKey: getDashboardIdOrSlugChartsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboard(params)
        .charts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardIdOrSlugCharts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugChartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['charts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardIdOrSlugChartsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardIdOrSlugCharts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugChartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['charts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardIdOrSlugChartsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDashboardIdOrSlugDatasetsQueryKey(
  params: Parameters<typeof client.dashboard>[0],
) {
  return ['dashboard', '/dashboard/{id_or_slug}/datasets', params] as const
}

export function getDashboardIdOrSlugDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.dashboard>['datasets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardIdOrSlugDatasetsQueryKey>
  >({
    queryKey: getDashboardIdOrSlugDatasetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboard(params)
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardIdOrSlugDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardIdOrSlugDatasetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardIdOrSlugDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardIdOrSlugDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardIdOrSlugDatasetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDashboardPkMutationKey() {
  return ['dashboard', '/dashboard/{pk}', 'PUT'] as const
}

export function getPutDashboardPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboard>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dashboard>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboard>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dashboard>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDashboardPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDashboardPkMutationKey() {
  return ['dashboard', '/dashboard/{pk}', 'DELETE'] as const
}

export function getDeleteDashboardPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dashboard>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dashboard>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboard>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dashboard>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dashboard>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDashboardPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardPkThumbnailDigestIndexQueryKey(
  params: Parameters<typeof client.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/{pk}/thumbnail/{digest}/', params, params2, keyArgs] as const
}

export function getDashboardPkThumbnailDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardPkThumbnailDigestIndexQueryKey>
  >({
    queryKey: getDashboardPkThumbnailDigestIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboard(params)
        .thumbnail(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardPkThumbnailDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardPkThumbnailDigestIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardPkThumbnailDigestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardPkThumbnailDigestIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatabaseIndexQueryKey(options?: Parameters<typeof client.database.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/', keyArgs] as const
}

export function getDatabaseIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.get>>['error'], null>,
>(options?: Parameters<typeof client.database.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatabaseIndexQueryKey>
  >({
    queryKey: getDatabaseIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatabaseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabaseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabaseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabaseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatabaseIndexMutationKey() {
  return ['database', '/database/', 'POST'] as const
}

export function getPostDatabaseIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.database.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.database.post>[0]
      options?: Parameters<typeof client.database.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.database.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.database.post>[0]
          options?: Parameters<typeof client.database.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabaseIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabaseInfoQueryKey(options?: Parameters<typeof client.database._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/_info', keyArgs] as const
}

export function getDatabaseInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database._info.get>>['error'], null>,
>(options?: Parameters<typeof client.database._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatabaseInfoQueryKey>
  >({
    queryKey: getDatabaseInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.database._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatabaseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabaseInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabaseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabaseInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatabaseAvailableIndexQueryKey() {
  return ['database', '/database/available/'] as const
}

export function getDatabaseAvailableIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.available.get>>['error'], null>,
>(options?: Parameters<typeof client.database.available.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.database.available.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatabaseAvailableIndexQueryKey>
  >({
    queryKey: getDatabaseAvailableIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.database.available.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatabaseAvailableIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.available.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.available.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseAvailableIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabaseAvailableIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabaseAvailableIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.available.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.available.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseAvailableIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabaseAvailableIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatabaseExportIndexQueryKey(
  options?: Parameters<typeof client.database.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/export/', keyArgs] as const
}

export function getDatabaseExportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.export.get>>['error'], null>,
>(options?: Parameters<typeof client.database.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatabaseExportIndexQueryKey>
  >({
    queryKey: getDatabaseExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.database.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatabaseExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabaseExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabaseExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabaseExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabaseExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatabaseImportIndexMutationKey() {
  return ['database', '/database/import/', 'POST'] as const
}

export function getPostDatabaseImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.database.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.database.import.post>[0]
      options?: Parameters<typeof client.database.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.database.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.database.import.post>[0]
          options?: Parameters<typeof client.database.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabaseImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatabaseTestConnectionMutationKey() {
  return ['database', '/database/test_connection', 'POST'] as const
}

export function getPostDatabaseTestConnectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.test_connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.database.test_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.database.test_connection.post>[0]
      options?: Parameters<typeof client.database.test_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseTestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.test_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseTestConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.database.test_connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.database.test_connection.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.database.test_connection.post>[0]
          options?: Parameters<typeof client.database.test_connection.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabaseTestConnectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatabaseValidateParametersMutationKey() {
  return ['database', '/database/validate_parameters', 'POST'] as const
}

export function getPostDatabaseValidateParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.database.validate_parameters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.database.validate_parameters.post>[0]
      options?: Parameters<typeof client.database.validate_parameters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseValidateParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.validate_parameters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseValidateParameters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.database.validate_parameters.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.database.validate_parameters.post>[0]
          options?: Parameters<typeof client.database.validate_parameters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabaseValidateParametersMutationOptions<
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

export function getDatabasePkQueryKey(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/{pk}', params, keyArgs] as const
}

export function getDatabasePkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkQueryKey>
  >({
    queryKey: getDatabasePkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabasePkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabasePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabasePkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDatabasePkMutationKey() {
  return ['database', '/database/{pk}', 'PUT'] as const
}

export function getPutDatabasePkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.database>['put']>[0]
      options?: Parameters<ReturnType<typeof client.database>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasePk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.database>['put']>[0]
          options?: Parameters<ReturnType<typeof client.database>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatabasePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatabasePkMutationKey() {
  return ['database', '/database/{pk}', 'DELETE'] as const
}

export function getDeleteDatabasePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.database>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.database>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.database>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.database>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatabasePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabasePkFunctionNamesIndexQueryKey(
  params: Parameters<typeof client.database>[0],
) {
  return ['database', '/database/{pk}/function_names/', params] as const
}

export function getDatabasePkFunctionNamesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['function_names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkFunctionNamesIndexQueryKey>
  >({
    queryKey: getDatabasePkFunctionNamesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .function_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkFunctionNamesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkFunctionNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['function_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasePkFunctionNamesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasePkFunctionNamesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkFunctionNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['function_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasePkFunctionNamesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatabasePkRelatedObjectsIndexQueryKey(
  params: Parameters<typeof client.database>[0],
) {
  return ['database', '/database/{pk}/related_objects/', params] as const
}

export function getDatabasePkRelatedObjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['related_objects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkRelatedObjectsIndexQueryKey>
  >({
    queryKey: getDatabasePkRelatedObjectsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkRelatedObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkRelatedObjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasePkRelatedObjectsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasePkRelatedObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkRelatedObjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasePkRelatedObjectsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatabasePkSchemasIndexQueryKey(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/{pk}/schemas/', params, keyArgs] as const
}

export function getDatabasePkSchemasIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkSchemasIndexQueryKey>
  >({
    queryKey: getDatabasePkSchemasIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkSchemasIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSchemasIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasePkSchemasIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasePkSchemasIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSchemasIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasePkSchemasIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatabasePkSelectStarTableNameIndexQueryKey(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/{pk}/select_star/{table_name}/', params, params2, keyArgs] as const
}

export function getDatabasePkSelectStarTableNameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkSelectStarTableNameIndexQueryKey>
  >({
    queryKey: getDatabasePkSelectStarTableNameIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .select_star(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkSelectStarTableNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSelectStarTableNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDatabasePkSelectStarTableNameIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasePkSelectStarTableNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSelectStarTableNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDatabasePkSelectStarTableNameIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0],
) {
  return [
    'database',
    '/database/{pk}/select_star/{table_name}/{schema_name}/',
    params,
    params2,
    params3,
  ] as const
}

export function getDatabasePkSelectStarTableNameSchemaNameIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
  >({
    queryKey: getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .select_star(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkSelectStarTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasePkSelectStarTableNameSchemaNameIndexQueryOptions<TData, TError>(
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

export function useSuspenseDatabasePkSelectStarTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasePkSelectStarTableNameSchemaNameIndexQueryOptions<TData, TError>(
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

export function getDatabasePkTableTableNameSchemaNameIndexQueryKey(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0],
) {
  return [
    'database',
    '/database/{pk}/table/{table_name}/{schema_name}/',
    params,
    params2,
    params3,
  ] as const
}

export function getDatabasePkTableTableNameSchemaNameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasePkTableTableNameSchemaNameIndexQueryKey>
  >({
    queryKey: getDatabasePkTableTableNameSchemaNameIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .database(params)
        .table(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasePkTableTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkTableTableNameSchemaNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasePkTableTableNameSchemaNameIndexQueryOptions<TData, TError>(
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

export function useSuspenseDatabasePkTableTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.database>[0],
  params2: Parameters<ReturnType<typeof client.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasePkTableTableNameSchemaNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasePkTableTableNameSchemaNameIndexQueryOptions<TData, TError>(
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

export function getDatasetIndexQueryKey(options?: Parameters<typeof client.dataset.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/', keyArgs] as const
}

export function getDatasetIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.get>>['error'], null>,
>(options?: Parameters<typeof client.dataset.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetIndexQueryKey>
  >({
    queryKey: getDatasetIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatasetIndexMutationKey() {
  return ['dataset', '/dataset/', 'POST'] as const
}

export function getPostDatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataset.post>[0]
      options?: Parameters<typeof client.dataset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dataset.post>[0]
          options?: Parameters<typeof client.dataset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetIndexMutationKey() {
  return ['dataset', '/dataset/', 'DELETE'] as const
}

export function getDeleteDatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dataset.delete>[0]
      options?: Parameters<typeof client.dataset.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.dataset.delete>[0]
          options?: Parameters<typeof client.dataset.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetInfoQueryKey(options?: Parameters<typeof client.dataset._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/_info', keyArgs] as const
}

export function getDatasetInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset._info.get>>['error'], null>,
>(options?: Parameters<typeof client.dataset._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetInfoQueryKey>
  >({
    queryKey: getDatasetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataset._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatasetDistinctColumnNameQueryKey(
  params: Parameters<typeof client.dataset.distinct>[0],
  options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/distinct/{column_name}', params, keyArgs] as const
}

export function getDatasetDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.distinct>[0],
  options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetDistinctColumnNameQueryKey>
  >({
    queryKey: getDatasetDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataset
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.distinct>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.distinct>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatasetExportIndexQueryKey(
  options?: Parameters<typeof client.dataset.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/export/', keyArgs] as const
}

export function getDatasetExportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.export.get>>['error'], null>,
>(options?: Parameters<typeof client.dataset.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetExportIndexQueryKey>
  >({
    queryKey: getDatasetExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataset.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatasetImportIndexMutationKey() {
  return ['dataset', '/dataset/import/', 'POST'] as const
}

export function getPostDatasetImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataset.import.post>[0]
      options?: Parameters<typeof client.dataset.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dataset.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dataset.import.post>[0]
          options?: Parameters<typeof client.dataset.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetRelatedColumnNameQueryKey(
  params: Parameters<typeof client.dataset.related>[0],
  options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/related/{column_name}', params, keyArgs] as const
}

export function getDatasetRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.related>[0],
  options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetRelatedColumnNameQueryKey>
  >({
    queryKey: getDatasetRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataset
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatasetPkQueryKey(
  params: Parameters<typeof client.dataset>[0],
  options?: Parameters<ReturnType<typeof client.dataset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/{pk}', params, keyArgs] as const
}

export function getDatasetPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: Parameters<ReturnType<typeof client.dataset>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetPkQueryKey>
  >({
    queryKey: getDatasetPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dataset(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDatasetPkMutationKey() {
  return ['dataset', '/dataset/{pk}', 'PUT'] as const
}

export function getPutDatasetPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataset>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dataset>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dataset>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dataset>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatasetPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetPkMutationKey() {
  return ['dataset', '/dataset/{pk}', 'DELETE'] as const
}

export function getDeleteDatasetPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataset>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dataset>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dataset>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetPkColumnColumnIdMutationKey() {
  return ['dataset', '/dataset/{pk}/column/{column_id}', 'DELETE'] as const
}

export function getDeleteDatasetPkColumnColumnIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  params2: Parameters<ReturnType<typeof client.dataset>['column']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkColumnColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(params).column(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPkColumnColumnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  params2: Parameters<ReturnType<typeof client.dataset>['column']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetPkColumnColumnIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDatasetPkMetricMetricIdMutationKey() {
  return ['dataset', '/dataset/{pk}/metric/{metric_id}', 'DELETE'] as const
}

export function getDeleteDatasetPkMetricMetricIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  params2: Parameters<ReturnType<typeof client.dataset>['metric']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkMetricMetricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(params).metric(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPkMetricMetricId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  params2: Parameters<ReturnType<typeof client.dataset>['metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetPkMetricMetricIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutDatasetPkRefreshMutationKey() {
  return ['dataset', '/dataset/{pk}/refresh', 'PUT'] as const
}

export function getPutDatasetPkRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetPkRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(params).refresh.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetPkRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[0]
          options?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatasetPkRefreshMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetPkRelatedObjectsQueryKey(params: Parameters<typeof client.dataset>[0]) {
  return ['dataset', '/dataset/{pk}/related_objects', params] as const
}

export function getDatasetPkRelatedObjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: Parameters<ReturnType<typeof client.dataset>['related_objects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetPkRelatedObjectsQueryKey>
  >({
    queryKey: getDatasetPkRelatedObjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dataset(params)
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetPkRelatedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetPkRelatedObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetPkRelatedObjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetPkRelatedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataset>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetPkRelatedObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetPkRelatedObjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLogIndexQueryKey(options?: Parameters<typeof client.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log', '/log/', keyArgs] as const
}

export function getLogIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log.get>>['error'], null>,
>(options?: Parameters<typeof client.log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogIndexQueryKey>
  >({
    queryKey: getLogIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogIndex<
  TData = Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogIndex<
  TData = Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLogIndexMutationKey() {
  return ['log', '/log/', 'POST'] as const
}

export function getPostLogIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.log.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.log.post>[0]
      options?: Parameters<typeof client.log.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.log.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.log.post>[0]
          options?: Parameters<typeof client.log.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogPkQueryKey(
  params: Parameters<typeof client.log>[0],
  options?: Parameters<ReturnType<typeof client.log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log', '/log/{pk}', params, keyArgs] as const
}

export function getLogPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.log>[0],
  options?: Parameters<ReturnType<typeof client.log>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogPkQueryKey>
  >({
    queryKey: getLogPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .log(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.log>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.log>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMenuIndexQueryKey() {
  return ['menu', '/menu/'] as const
}

export function getMenuIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menu.get>>['error'], null>,
>(options?: Parameters<typeof client.menu.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMenuIndexQueryKey>
  >({
    queryKey: getMenuIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.menu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMenuIndex<
  TData = Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMenuIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.menu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMenuIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMenuIndex<
  TData = Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMenuIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.menu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMenuIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOpenapiVersionOpenapiQueryKey(params: Parameters<typeof client.openapi>[0]) {
  return ['openapi', '/openapi/{version}/_openapi', params] as const
}

export function getOpenapiVersionOpenapiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.openapi>[0],
  options?: Parameters<ReturnType<typeof client.openapi>['_openapi']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiVersionOpenapiQueryKey>
  >({
    queryKey: getOpenapiVersionOpenapiQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .openapi(params)
        ._openapi.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOpenapiVersionOpenapi<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.openapi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiVersionOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.openapi>['_openapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOpenapiVersionOpenapiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOpenapiVersionOpenapi<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.openapi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiVersionOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.openapi>['_openapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOpenapiVersionOpenapiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQueryIndexQueryKey(options?: Parameters<typeof client.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/', keyArgs] as const
}

export function getQueryIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(options?: Parameters<typeof client.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryIndexQueryKey>
  >({
    queryKey: getQueryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQueryDistinctColumnNameQueryKey(
  params: Parameters<typeof client.query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/distinct/{column_name}', params, keyArgs] as const
}

export function getQueryDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryDistinctColumnNameQueryKey>
  >({
    queryKey: getQueryDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.distinct>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueryDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.distinct>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueryDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQueryRelatedColumnNameQueryKey(
  params: Parameters<typeof client.query.related>[0],
  options?: Parameters<ReturnType<typeof client.query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/related/{column_name}', params, keyArgs] as const
}

export function getQueryRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.related>[0],
  options?: Parameters<ReturnType<typeof client.query.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryRelatedColumnNameQueryKey>
  >({
    queryKey: getQueryRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueryRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueryRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQueryPkQueryKey(
  params: Parameters<typeof client.query>[0],
  options?: Parameters<ReturnType<typeof client.query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/{pk}', params, keyArgs] as const
}

export function getQueryPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: Parameters<ReturnType<typeof client.query>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryPkQueryKey>
  >({
    queryKey: getQueryPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .query(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQueryPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQueryPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportIndexQueryKey(options?: Parameters<typeof client.report.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/', keyArgs] as const
}

export function getReportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.get>>['error'], null>,
>(options?: Parameters<typeof client.report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportIndexQueryKey>
  >({
    queryKey: getReportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReportIndexMutationKey() {
  return ['report', '/report/', 'POST'] as const
}

export function getPostReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.report.post>[0]
      options?: Parameters<typeof client.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.report.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.report.post>[0]
          options?: Parameters<typeof client.report.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReportIndexMutationKey() {
  return ['report', '/report/', 'DELETE'] as const
}

export function getDeleteReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.report.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.report.delete>[0]
      options?: Parameters<typeof client.report.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.report.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.report.delete>[0]
          options?: Parameters<typeof client.report.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportInfoQueryKey(options?: Parameters<typeof client.report._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/_info', keyArgs] as const
}

export function getReportInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report._info.get>>['error'], null>,
>(options?: Parameters<typeof client.report._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportInfoQueryKey>
  >({
    queryKey: getReportInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportInfo<
  TData = Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportInfo<
  TData = Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportRelatedColumnNameQueryKey(
  params: Parameters<typeof client.report.related>[0],
  options?: Parameters<ReturnType<typeof client.report.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/related/{column_name}', params, keyArgs] as const
}

export function getReportRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.related>[0],
  options?: Parameters<ReturnType<typeof client.report.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportRelatedColumnNameQueryKey>
  >({
    queryKey: getReportRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportPkQueryKey(
  params: Parameters<typeof client.report>[0],
  options?: Parameters<ReturnType<typeof client.report>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/{pk}', params, keyArgs] as const
}

export function getReportPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.report>[0],
  options?: Parameters<ReturnType<typeof client.report>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.report>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportPkQueryKey>
  >({
    queryKey: getReportPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .report(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutReportPkMutationKey() {
  return ['report', '/report/{pk}', 'PUT'] as const
}

export function getPutReportPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.report>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.report>['put']>[0]
      options?: Parameters<ReturnType<typeof client.report>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReportPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.report>['put']>[0]
          options?: Parameters<ReturnType<typeof client.report>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReportPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReportPkMutationKey() {
  return ['report', '/report/{pk}', 'DELETE'] as const
}

export function getDeleteReportPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.report>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.report>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.report>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.report>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.report>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportPkLogIndexQueryKey(
  params: Parameters<typeof client.report>[0],
  options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/{pk}/log/', params, keyArgs] as const
}

export function getReportPkLogIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPkLogIndexQueryKey>
  >({
    queryKey: getReportPkLogIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .report(params)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportPkLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportPkLogIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportPkLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportPkLogIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportPkLogLogIdQueryKey(
  params: Parameters<typeof client.report>[0],
  params2: Parameters<ReturnType<typeof client.report>['log']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/{pk}/log/{log_id}', params, params2, keyArgs] as const
}

export function getReportPkLogLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  params2: Parameters<ReturnType<typeof client.report>['log']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPkLogLogIdQueryKey>
  >({
    queryKey: getReportPkLogLogIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .report(params)
        .log(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportPkLogLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  params2: Parameters<ReturnType<typeof client.report>['log']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkLogLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportPkLogLogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportPkLogLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report>[0],
  params2: Parameters<ReturnType<typeof client.report>['log']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPkLogLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportPkLogLogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSavedQueryIndexQueryKey(options?: Parameters<typeof client.saved_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/', keyArgs] as const
}

export function getSavedQueryIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.get>>['error'], null>,
>(options?: Parameters<typeof client.saved_query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryIndexQueryKey>
  >({
    queryKey: getSavedQueryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSavedQueryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSavedQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSavedQueryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSavedQueryIndexMutationKey() {
  return ['saved_query', '/saved_query/', 'POST'] as const
}

export function getPostSavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saved_query.post>[0]
      options?: Parameters<typeof client.saved_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.saved_query.post>[0]
          options?: Parameters<typeof client.saved_query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSavedQueryIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSavedQueryIndexMutationKey() {
  return ['saved_query', '/saved_query/', 'DELETE'] as const
}

export function getDeleteSavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.saved_query.delete>[0]
      options?: Parameters<typeof client.saved_query.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.saved_query.delete>[0]
          options?: Parameters<typeof client.saved_query.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSavedQueryIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSavedQueryInfoQueryKey(
  options?: Parameters<typeof client.saved_query._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/_info', keyArgs] as const
}

export function getSavedQueryInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query._info.get>>['error'], null>,
>(options?: Parameters<typeof client.saved_query._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryInfoQueryKey>
  >({
    queryKey: getSavedQueryInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_query._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSavedQueryInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSavedQueryInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query._info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSavedQueryInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSavedQueryDistinctColumnNameQueryKey(
  params: Parameters<typeof client.saved_query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/distinct/{column_name}', params, keyArgs] as const
}

export function getSavedQueryDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryDistinctColumnNameQueryKey>
  >({
    queryKey: getSavedQueryDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_query
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.distinct>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSavedQueryDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSavedQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.distinct>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryDistinctColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSavedQueryDistinctColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSavedQueryExportIndexQueryKey(
  options?: Parameters<typeof client.saved_query.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/export/', keyArgs] as const
}

export function getSavedQueryExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.export.get>>['error'], null>,
>(options?: Parameters<typeof client.saved_query.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryExportIndexQueryKey>
  >({
    queryKey: getSavedQueryExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_query.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSavedQueryExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSavedQueryExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_query.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSavedQueryExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSavedQueryImportIndexMutationKey() {
  return ['saved_query', '/saved_query/import/', 'POST'] as const
}

export function getPostSavedQueryImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saved_query.import.post>[0]
      options?: Parameters<typeof client.saved_query.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSavedQueryImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSavedQueryImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.saved_query.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.saved_query.import.post>[0]
          options?: Parameters<typeof client.saved_query.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSavedQueryImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSavedQueryRelatedColumnNameQueryKey(
  params: Parameters<typeof client.saved_query.related>[0],
  options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/related/{column_name}', params, keyArgs] as const
}

export function getSavedQueryRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.related>[0],
  options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryRelatedColumnNameQueryKey>
  >({
    queryKey: getSavedQueryRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_query
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.related>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSavedQueryRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSavedQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query.related>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryRelatedColumnNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSavedQueryRelatedColumnNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSavedQueryPkQueryKey(
  params: Parameters<typeof client.saved_query>[0],
  options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/{pk}', params, keyArgs] as const
}

export function getSavedQueryPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query>[0],
  options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSavedQueryPkQueryKey>
  >({
    queryKey: getSavedQueryPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .saved_query(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSavedQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSavedQueryPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSavedQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_query>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSavedQueryPkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSavedQueryPkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSavedQueryPkMutationKey() {
  return ['saved_query', '/saved_query/{pk}', 'PUT'] as const
}

export function getPutSavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saved_query>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.saved_query>['put']>[0]
      options?: Parameters<ReturnType<typeof client.saved_query>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saved_query>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.saved_query>['put']>[0]
          options?: Parameters<ReturnType<typeof client.saved_query>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSavedQueryPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSavedQueryPkMutationKey() {
  return ['saved_query', '/saved_query/{pk}', 'DELETE'] as const
}

export function getDeleteSavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saved_query>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.saved_query>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.saved_query>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saved_query>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.saved_query>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.saved_query>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSavedQueryPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecurityCsrfTokenIndexQueryKey() {
  return ['security', '/security/csrf_token/'] as const
}

export function getSecurityCsrfTokenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.security.csrf_token.get>>['error'], null>,
>(options?: Parameters<typeof client.security.csrf_token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.security.csrf_token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityCsrfTokenIndexQueryKey>
  >({
    queryKey: getSecurityCsrfTokenIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.security.csrf_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityCsrfTokenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.security.csrf_token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.security.csrf_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityCsrfTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.security.csrf_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecurityCsrfTokenIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecurityCsrfTokenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.security.csrf_token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.security.csrf_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityCsrfTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.security.csrf_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecurityCsrfTokenIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSecurityLoginMutationKey() {
  return ['security', '/security/login', 'POST'] as const
}

export function getPostSecurityLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.security.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.security.login.post>[0]
      options?: Parameters<typeof client.security.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.security.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.security.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.security.login.post>[0]
          options?: Parameters<typeof client.security.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecurityRefreshMutationKey() {
  return ['security', '/security/refresh', 'POST'] as const
}

export function getPostSecurityRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.security.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.security.refresh.post>[0]
      options?: Parameters<typeof client.security.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.security.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.security.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.security.refresh.post>[0]
          options?: Parameters<typeof client.security.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
