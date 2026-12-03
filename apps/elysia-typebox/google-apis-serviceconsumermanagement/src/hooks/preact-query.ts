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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1NameQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', params, keyArgs] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ParentConsumerQuotaMetricsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/consumerQuotaMetrics', params, keyArgs] as const
}

export function getV1beta1ParentConsumerQuotaMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentConsumerQuotaMetricsQueryKey>
  >({
    queryKey: getV1beta1ParentConsumerQuotaMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .consumerQuotaMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentConsumerQuotaMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentConsumerQuotaMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentConsumerQuotaMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentConsumerQuotaMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentConsumerQuotaMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['consumerQuotaMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentConsumerQuotaMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentConsumerQuotaMetricsImportProducerOverridesMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/{parent}/consumerQuotaMetrics:importProducerOverrides',
    'POST',
  ] as const
}

export function getPostV1beta1ParentConsumerQuotaMetricsImportProducerOverridesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['consumerQuotaMetrics:importProducerOverrides']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta1>['consumerQuotaMetrics:importProducerOverrides']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1beta1>['consumerQuotaMetrics:importProducerOverrides']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta1>['consumerQuotaMetrics:importProducerOverrides']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentConsumerQuotaMetricsImportProducerOverridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['consumerQuotaMetrics:importProducerOverrides'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentConsumerQuotaMetricsImportProducerOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['consumerQuotaMetrics:importProducerOverrides']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1beta1
              >['consumerQuotaMetrics:importProducerOverrides']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1beta1
            >['consumerQuotaMetrics:importProducerOverrides']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1beta1
            >['consumerQuotaMetrics:importProducerOverrides']['post']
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
    getPostV1beta1ParentConsumerQuotaMetricsImportProducerOverridesMutationOptions<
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

export function getV1beta1ParentProducerOverridesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/producerOverrides', params, keyArgs] as const
}

export function getV1beta1ParentProducerOverridesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentProducerOverridesQueryKey>
  >({
    queryKey: getV1beta1ParentProducerOverridesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .producerOverrides.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentProducerOverrides<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentProducerOverridesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentProducerOverridesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentProducerOverrides<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentProducerOverridesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentProducerOverridesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentProducerOverridesMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/producerOverrides', 'POST'] as const
}

export function getPostV1beta1ParentProducerOverridesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentProducerOverridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).producerOverrides.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentProducerOverrides<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['producerOverrides']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentProducerOverridesMutationOptions<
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
