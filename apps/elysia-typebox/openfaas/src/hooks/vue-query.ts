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

export function getHealthzQueryOptions(options?: Parameters<typeof client.healthz.get>[0]) {
  return {
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthzQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthzQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.healthz.get({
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions(options?: Parameters<typeof client.metrics.get>[0]) {
  return {
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.get({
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

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions(options?: Parameters<typeof client.system.info.get>[0]) {
  return {
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.info.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.alert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.system.alert.post>[0]
            options?: Parameters<typeof client.system.alert.post>[1]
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

export function getSystemFunctionsQueryOptions(
  options?: Parameters<typeof client.system.functions.get>[0],
) {
  return {
    queryKey: getSystemFunctionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.functions.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemFunctionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.functions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.functions.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.system.functions.put>[0]
            options?: Parameters<typeof client.system.functions.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.functions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.system.functions.post>[0]
            options?: Parameters<typeof client.system.functions.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.system)['scale-function']>[0]>) {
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
      const { data, error } = await client.system['scale-function'](toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.system)['scale-function']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.system.function>[0]>,
  options?: Parameters<ReturnType<typeof client.system.function>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['system', '/system/function/{functionName}', toValue(params), keyArgs] as const
}

export function getSystemFunctionFunctionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.function>[0]>,
  options?: Parameters<ReturnType<typeof client.system.function>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemFunctionFunctionNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .function(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.system.function>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.function>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemFunctionFunctionNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSystemFunctionFunctionNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .function(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSystemSecretsQueryKey() {
  return ['system', '/system/secrets'] as const
}

export function getSystemSecretsQueryOptions(
  options?: Parameters<typeof client.system.secrets.get>[0],
) {
  return {
    queryKey: getSystemSecretsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemSecretsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.secrets.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.secrets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.system.secrets.put>[0]
            options?: Parameters<typeof client.system.secrets.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.system.secrets.post>[0]
            options?: Parameters<typeof client.system.secrets.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.secrets.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.system.secrets.delete>[0]
            options?: Parameters<typeof client.system.secrets.delete>[1]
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

export function getSystemLogsQueryOptions(options: Parameters<typeof client.system.logs.get>[0]) {
  return {
    queryKey: getSystemLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemLogs<
  TData = Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.system.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.logs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSystemNamespacesQueryKey() {
  return ['system', '/system/namespaces'] as const
}

export function getSystemNamespacesQueryOptions(
  options?: Parameters<typeof client.system.namespaces.get>[0],
) {
  return {
    queryKey: getSystemNamespacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.namespaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.system.namespaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemNamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemNamespacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.namespaces.get({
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

export function getPostAsyncFunctionFunctionNameMutationKey() {
  return ['async-function', '/async-function/{functionName}', 'POST'] as const
}

export function getPostAsyncFunctionFunctionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['async-function']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['async-function']>[0]>) {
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
      const { data, error } = await client['async-function'](toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['async-function']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.function>[0]>) {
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
      const { data, error } = await client.function(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionFunctionName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.function>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.function>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
