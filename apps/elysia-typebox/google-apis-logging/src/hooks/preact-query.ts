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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2EntriesCopyMutationKey() {
  return ['v2', '/v2/entries:copy', 'POST'] as const
}

export function getPostV2EntriesCopyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:copy']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['entries:copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['entries:copy']['post']>[0]
      options?: Parameters<(typeof client.v2)['entries:copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntriesCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['entries:copy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntriesCopy<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:copy']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['entries:copy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['entries:copy']['post']>[0]
          options?: Parameters<(typeof client.v2)['entries:copy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EntriesCopyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EntriesListMutationKey() {
  return ['v2', '/v2/entries:list', 'POST'] as const
}

export function getPostV2EntriesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['entries:list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['entries:list']['post']>[0]
      options?: Parameters<(typeof client.v2)['entries:list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntriesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['entries:list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntriesList<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['entries:list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['entries:list']['post']>[0]
          options?: Parameters<(typeof client.v2)['entries:list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EntriesListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EntriesTailMutationKey() {
  return ['v2', '/v2/entries:tail', 'POST'] as const
}

export function getPostV2EntriesTailMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:tail']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['entries:tail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['entries:tail']['post']>[0]
      options?: Parameters<(typeof client.v2)['entries:tail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntriesTailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['entries:tail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntriesTail<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:tail']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['entries:tail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['entries:tail']['post']>[0]
          options?: Parameters<(typeof client.v2)['entries:tail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EntriesTailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EntriesWriteMutationKey() {
  return ['v2', '/v2/entries:write', 'POST'] as const
}

export function getPostV2EntriesWriteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:write']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['entries:write']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['entries:write']['post']>[0]
      options?: Parameters<(typeof client.v2)['entries:write']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntriesWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['entries:write'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntriesWrite<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['entries:write']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['entries:write']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['entries:write']['post']>[0]
          options?: Parameters<(typeof client.v2)['entries:write']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EntriesWriteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MonitoredResourceDescriptorsQueryKey(
  options?: Parameters<typeof client.v2.monitoredResourceDescriptors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/monitoredResourceDescriptors', keyArgs] as const
}

export function getV2MonitoredResourceDescriptorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.monitoredResourceDescriptors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MonitoredResourceDescriptorsQueryKey>
  >({
    queryKey: getV2MonitoredResourceDescriptorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.monitoredResourceDescriptors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2MonitoredResourceDescriptors<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MonitoredResourceDescriptorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.monitoredResourceDescriptors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MonitoredResourceDescriptorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MonitoredResourceDescriptors<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.monitoredResourceDescriptors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MonitoredResourceDescriptorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.monitoredResourceDescriptors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MonitoredResourceDescriptorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2LogNameMutationKey() {
  return ['v2', '/v2/{logName}', 'DELETE'] as const
}

export function getDeleteV2LogNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LogName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LogNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MetricNameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{metricName}', params] as const
}

export function getV2MetricNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MetricNameQueryKey>
  >({
    queryKey: getV2MetricNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MetricNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2MetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MetricNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2MetricNameMutationKey() {
  return ['v2', '/v2/{metricName}', 'PUT'] as const
}

export function getPutV2MetricNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2MetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2MetricName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2MetricNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2MetricNameMutationKey() {
  return ['v2', '/v2/{metricName}', 'DELETE'] as const
}

export function getDeleteV2MetricNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2MetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2MetricName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2MetricNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2NameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function getV2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameQueryKey>
  >({
    queryKey: getV2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2NameCmekSettingsQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}/cmekSettings', params] as const
}

export function getV2NameCmekSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['cmekSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameCmekSettingsQueryKey>
  >({
    queryKey: getV2NameCmekSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .cmekSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2NameCmekSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameCmekSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['cmekSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameCmekSettingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2NameCmekSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameCmekSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['cmekSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameCmekSettingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV2NameCmekSettingsMutationKey() {
  return ['v2', '/v2/{name}/cmekSettings', 'PATCH'] as const
}

export function getPatchV2NameCmekSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['cmekSettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['cmekSettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameCmekSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).cmekSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2NameCmekSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['cmekSettings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['cmekSettings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['cmekSettings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameCmekSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getV2NameLocationsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{name}/locations', params, keyArgs] as const
}

export function getV2NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameLocationsQueryKey>
  >({
    queryKey: getV2NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameLocationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameLocationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2NameOperationsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{name}/operations', params, keyArgs] as const
}

export function getV2NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameOperationsQueryKey>
  >({
    queryKey: getV2NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameOperationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameOperationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2NameSettingsQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}/settings', params] as const
}

export function getV2NameSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameSettingsQueryKey>
  >({
    queryKey: getV2NameSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2NameSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameSettingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2NameSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameSettingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV2NameSettingsMutationKey() {
  return ['v2', '/v2/{name}/settings', 'PATCH'] as const
}

export function getPatchV2NameSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2NameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['settings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['settings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['settings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameSettingsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentBucketsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['buckets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/buckets', params, keyArgs] as const
}

export function getV2ParentBucketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['buckets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentBucketsQueryKey>
  >({
    queryKey: getV2ParentBucketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .buckets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentBuckets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['buckets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentBucketsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentBuckets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['buckets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentBucketsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentBucketsMutationKey() {
  return ['v2', '/v2/{parent}/buckets', 'POST'] as const
}

export function getPostV2ParentBucketsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['buckets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['buckets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentBucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).buckets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentBuckets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['buckets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['buckets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['buckets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentBucketsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ParentBucketsCreateAsyncMutationKey() {
  return ['v2', '/v2/{parent}/buckets:createAsync', 'POST'] as const
}

export function getPostV2ParentBucketsCreateAsyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets:createAsync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['buckets:createAsync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['buckets:createAsync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['buckets:createAsync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentBucketsCreateAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params)['buckets:createAsync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentBucketsCreateAsync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['buckets:createAsync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['buckets:createAsync']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['buckets:createAsync']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['buckets:createAsync']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentBucketsCreateAsyncMutationOptions<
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

export function getV2ParentExclusionsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['exclusions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/exclusions', params, keyArgs] as const
}

export function getV2ParentExclusionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['exclusions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentExclusionsQueryKey>
  >({
    queryKey: getV2ParentExclusionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .exclusions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentExclusions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentExclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['exclusions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentExclusionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentExclusions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentExclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['exclusions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentExclusionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentExclusionsMutationKey() {
  return ['v2', '/v2/{parent}/exclusions', 'POST'] as const
}

export function getPostV2ParentExclusionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['exclusions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['exclusions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentExclusionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).exclusions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentExclusions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['exclusions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['exclusions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['exclusions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentExclusionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentLinksQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/links', params, keyArgs] as const
}

export function getV2ParentLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentLinksQueryKey>
  >({
    queryKey: getV2ParentLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentLinksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentLinksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentLinksMutationKey() {
  return ['v2', '/v2/{parent}/links', 'POST'] as const
}

export function getPostV2ParentLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['links']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['links']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['links']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['links']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentLinksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentLogsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/logs', params, keyArgs] as const
}

export function getV2ParentLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentLogsQueryKey>
  >({
    queryKey: getV2ParentLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ParentMetricsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/metrics', params, keyArgs] as const
}

export function getV2ParentMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentMetricsQueryKey>
  >({
    queryKey: getV2ParentMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentMetricsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentMetricsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentMetricsMutationKey() {
  return ['v2', '/v2/{parent}/metrics', 'POST'] as const
}

export function getPostV2ParentMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['metrics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['metrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['metrics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['metrics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['metrics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentMetricsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentRecentQueriesQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['recentQueries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/recentQueries', params, keyArgs] as const
}

export function getV2ParentRecentQueriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['recentQueries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentRecentQueriesQueryKey>
  >({
    queryKey: getV2ParentRecentQueriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .recentQueries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentRecentQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentRecentQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['recentQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentRecentQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentRecentQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['recentQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentRecentQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['recentQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentRecentQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ParentSavedQueriesQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/savedQueries', params, keyArgs] as const
}

export function getV2ParentSavedQueriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentSavedQueriesQueryKey>
  >({
    queryKey: getV2ParentSavedQueriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .savedQueries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentSavedQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentSavedQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentSavedQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentSavedQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ParentSavedQueriesMutationKey() {
  return ['v2', '/v2/{parent}/savedQueries', 'POST'] as const
}

export function getPostV2ParentSavedQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['savedQueries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentSavedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).savedQueries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['savedQueries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['savedQueries']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['savedQueries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentSavedQueriesMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentSinksQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['sinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/sinks', params, keyArgs] as const
}

export function getV2ParentSinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['sinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentSinksQueryKey>
  >({
    queryKey: getV2ParentSinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .sinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentSinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentSinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['sinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentSinksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentSinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentSinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['sinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentSinksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentSinksMutationKey() {
  return ['v2', '/v2/{parent}/sinks', 'POST'] as const
}

export function getPostV2ParentSinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['sinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['sinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentSinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).sinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentSinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['sinks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['sinks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['sinks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentSinksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentViewsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/views', params, keyArgs] as const
}

export function getV2ParentViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['views']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentViewsQueryKey>
  >({
    queryKey: getV2ParentViewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentViewsMutationKey() {
  return ['v2', '/v2/{parent}/views', 'POST'] as const
}

export function getPostV2ParentViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['views']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['views']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['views']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentViewsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SinkNameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{sinkName}', params] as const
}

export function getV2SinkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SinkNameQueryKey>
  >({
    queryKey: getV2SinkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SinkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SinkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SinkNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SinkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SinkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SinkNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2SinkNameMutationKey() {
  return ['v2', '/v2/{sinkName}', 'PUT'] as const
}

export function getPutV2SinkNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2SinkNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2SinkName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2SinkNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2SinkNameMutationKey() {
  return ['v2', '/v2/{sinkName}', 'DELETE'] as const
}

export function getDeleteV2SinkNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SinkNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SinkName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SinkNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2SinkNameMutationKey() {
  return ['v2', '/v2/{sinkName}', 'PATCH'] as const
}

export function getPatchV2SinkNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SinkNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SinkName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2SinkNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
