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

export function getImportApplicationUsageKey() {
  return ['importApplicationUsage'] as const
}

export function getReportDefinitionKey() {
  return ['reportDefinition'] as const
}

export function getReportDefinitionReportIdQueryKey(
  params: Parameters<typeof client.reportDefinition>[0],
) {
  return ['reportDefinition', '/reportDefinition/{reportId}', params] as const
}

export function getReportDefinitionReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportDefinitionReportIdQueryKey>
  >({
    queryKey: getReportDefinitionReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reportDefinition(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportDefinitionReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportDefinitionReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportDefinitionReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportDefinitionReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportDefinitionReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportDefinitionReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutReportDefinitionReportIdMutationKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'PUT'] as const
}

export function getPutReportDefinitionReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reportDefinition>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReportDefinitionReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
          options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReportDefinitionReportIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteReportDefinitionReportIdMutationKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'DELETE'] as const
}

export function getDeleteReportDefinitionReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reportDefinition>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportDefinitionReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportDefinitionReportIdMutationOptions<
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

export function getPostImportApplicationUsageMutationKey() {
  return ['importApplicationUsage', '/importApplicationUsage', 'POST'] as const
}

export function getPostImportApplicationUsageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.importApplicationUsage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.importApplicationUsage.post>[0]
      options?: Parameters<typeof client.importApplicationUsage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportApplicationUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.importApplicationUsage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportApplicationUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.importApplicationUsage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.importApplicationUsage.post>[0]
          options?: Parameters<typeof client.importApplicationUsage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportApplicationUsageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportDefinitionQueryKey(
  options?: Parameters<typeof client.reportDefinition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reportDefinition', '/reportDefinition', keyArgs] as const
}

export function getReportDefinitionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(options?: Parameters<typeof client.reportDefinition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportDefinitionQueryKey>
  >({
    queryKey: getReportDefinitionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reportDefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportDefinition<
  TData = Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reportDefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportDefinitionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportDefinition<
  TData = Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportDefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reportDefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportDefinitionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReportDefinitionMutationKey() {
  return ['reportDefinition', '/reportDefinition', 'POST'] as const
}

export function getPostReportDefinitionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reportDefinition.post>[0]
      options?: Parameters<typeof client.reportDefinition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportDefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reportDefinition.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reportDefinition.post>[0]
          options?: Parameters<typeof client.reportDefinition.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportDefinitionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
