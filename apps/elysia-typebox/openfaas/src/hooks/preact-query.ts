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

export function getAsyncFunctionKey() {
  return ['async-function'] as const
}

export function getFunctionKey() {
  return ['function'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(options?: Parameters<typeof client.healthz.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthzQueryKey>
  >({
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(options?: Parameters<typeof client.system.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSystemAlertMutationKey() {
  return ['system', '/system/alert', 'POST'] as const
}

export function getPostSystemAlertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.alert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.alert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.alert.post>[0]
      options?: Parameters<typeof client.system.alert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.alert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.system.alert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.alert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.alert.post>[0]
          options?: Parameters<typeof client.system.alert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemAlertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemFunctionsQueryKey() {
  return ['system', '/system/functions'] as const
}

export function getSystemFunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.system.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemFunctionsQueryKey>
  >({
    queryKey: getSystemFunctionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSystemFunctionsMutationKey() {
  return ['system', '/system/functions', 'PUT'] as const
}

export function getPutSystemFunctionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.functions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.functions.put>[0]
      options?: Parameters<typeof client.system.functions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.functions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.functions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.functions.put>[0]
          options?: Parameters<typeof client.system.functions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSystemFunctionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemFunctionsMutationKey() {
  return ['system', '/system/functions', 'POST'] as const
}

export function getPostSystemFunctionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.functions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.functions.post>[0]
      options?: Parameters<typeof client.system.functions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.functions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.functions.post>[0]
          options?: Parameters<typeof client.system.functions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemFunctionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSystemFunctionsMutationKey() {
  return ['system', '/system/functions', 'DELETE'] as const
}

export function getDeleteSystemFunctionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.functions.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.functions.delete>[0]
      options?: Parameters<typeof client.system.functions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSystemFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.functions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSystemFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.functions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.system.functions.delete>[0]
          options?: Parameters<typeof client.system.functions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSystemFunctionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemScaleFunctionFunctionNameMutationKey() {
  return ['system', '/system/scale-function/{functionName}', 'POST'] as const
}

export function getPostSystemScaleFunctionFunctionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.system)['scale-function']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.system)['scale-function']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.system)['scale-function']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.system)['scale-function']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.system)['scale-function']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemScaleFunctionFunctionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system['scale-function'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemScaleFunctionFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.system)['scale-function']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.system)['scale-function']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.system)['scale-function']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.system)['scale-function']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.system)['scale-function']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemScaleFunctionFunctionNameMutationOptions<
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

export function getSystemFunctionFunctionNameQueryKey(
  params: Parameters<typeof client.system.function>[0],
  options?: Parameters<ReturnType<typeof client.system.function>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['system', '/system/function/{functionName}', params, keyArgs] as const
}

export function getSystemFunctionFunctionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.function>[0],
  options?: Parameters<ReturnType<typeof client.system.function>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemFunctionFunctionNameQueryKey>
  >({
    queryKey: getSystemFunctionFunctionNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .function(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSystemFunctionFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.function>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemFunctionFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.function>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSystemFunctionFunctionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSystemFunctionFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.function>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemFunctionFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.function>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSystemFunctionFunctionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSystemSecretsQueryKey() {
  return ['system', '/system/secrets'] as const
}

export function getSystemSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.system.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemSecretsQueryKey>
  >({
    queryKey: getSystemSecretsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSystemSecretsMutationKey() {
  return ['system', '/system/secrets', 'PUT'] as const
}

export function getPutSystemSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.secrets.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.secrets.put>[0]
      options?: Parameters<typeof client.system.secrets.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.secrets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.secrets.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.secrets.put>[0]
          options?: Parameters<typeof client.system.secrets.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSystemSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemSecretsMutationKey() {
  return ['system', '/system/secrets', 'POST'] as const
}

export function getPostSystemSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.secrets.post>[0]
      options?: Parameters<typeof client.system.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.secrets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.secrets.post>[0]
          options?: Parameters<typeof client.system.secrets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSystemSecretsMutationKey() {
  return ['system', '/system/secrets', 'DELETE'] as const
}

export function getDeleteSystemSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.secrets.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.system.secrets.delete>[0]
      options?: Parameters<typeof client.system.secrets.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSystemSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.secrets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSystemSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.secrets.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.system.secrets.delete>[0]
          options?: Parameters<typeof client.system.secrets.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSystemSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemLogsQueryKey(options: Parameters<typeof client.system.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['system', '/system/logs', keyArgs] as const
}

export function getSystemLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.logs.get>>['error'], null>,
>(options: Parameters<typeof client.system.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemLogsQueryKey>
  >({
    queryKey: getSystemLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemLogs<
  TData = Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.system.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSystemLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemLogs<
  TData = Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.system.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSystemLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSystemNamespacesQueryKey() {
  return ['system', '/system/namespaces'] as const
}

export function getSystemNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.system.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemNamespacesQueryKey>
  >({
    queryKey: getSystemNamespacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAsyncFunctionFunctionNameMutationKey() {
  return ['async-function', '/async-function/{functionName}', 'POST'] as const
}

export function getPostAsyncFunctionFunctionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['async-function']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['async-function']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['async-function']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['async-function']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['async-function']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAsyncFunctionFunctionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['async-function'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAsyncFunctionFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['async-function']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['async-function']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['async-function']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['async-function']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['async-function']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAsyncFunctionFunctionNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostFunctionFunctionNameMutationKey() {
  return ['function', '/function/{functionName}', 'POST'] as const
}

export function getPostFunctionFunctionNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.function>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.function>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.function>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.function>['post']>[0]
      options?: Parameters<ReturnType<typeof client.function>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionFunctionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.function(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionFunctionName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.function>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.function>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.function>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.function>['post']>[0]
          options?: Parameters<ReturnType<typeof client.function>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionFunctionNameMutationOptions<TError, TOnMutateResult>(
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
