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

export function getApi2Key() {
  return ['api2'] as const
}

export function getApi2JsonAnonymizeSourceAnonymizedTokenQueryKey(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
) {
  return [
    'api2',
    '/api2/json/anonymize/{source}/{anonymized}/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonAnonymizeSourceAnonymizedTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonAnonymizeSourceAnonymizedTokenQueryKey>
  >({
    queryKey: getApi2JsonAnonymizeSourceAnonymizedTokenQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .anonymize(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonAnonymizeSourceAnonymizedToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonAnonymizeSourceAnonymizedTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonAnonymizeSourceAnonymizedTokenQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonAnonymizeSourceAnonymizedToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonAnonymizeSourceAnonymizedTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonAnonymizeSourceAnonymizedTokenQueryOptions<TData, TError>(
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

export function getApi2JsonApiKeyInfoQueryKey() {
  return ['api2', '/api2/json/apiKeyInfo'] as const
}

export function getApi2JsonApiKeyInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.apiKeyInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiKeyInfoQueryKey>
  >({
    queryKey: getApi2JsonApiKeyInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiKeyInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiKeyInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiKeyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiKeyInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonApiKeyInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiKeyInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiKeyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiKeyInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonApiKeyInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonApiServicesQueryKey() {
  return ['api2', '/api2/json/apiServices'] as const
}

export function getApi2JsonApiServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.apiServices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiServicesQueryKey>
  >({
    queryKey: getApi2JsonApiServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiServices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiServices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonApiServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiServices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonApiServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonApiStatusQueryKey() {
  return ['api2', '/api2/json/apiStatus'] as const
}

export function getApi2JsonApiStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.apiStatus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiStatusQueryKey>
  >({
    queryKey: getApi2JsonApiStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonApiUsageQueryKey() {
  return ['api2', '/api2/json/apiUsage'] as const
}

export function getApi2JsonApiUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.apiUsage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiUsageQueryKey>
  >({
    queryKey: getApi2JsonApiUsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiUsage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiUsage<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiUsage<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonApiUsageHistoryQueryKey() {
  return ['api2', '/api2/json/apiUsageHistory'] as const
}

export function getApi2JsonApiUsageHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.apiUsageHistory.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiUsageHistoryQueryKey>
  >({
    queryKey: getApi2JsonApiUsageHistoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiUsageHistory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiUsageHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsageHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonApiUsageHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiUsageHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsageHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonApiUsageHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonApiUsageHistoryAggregateQueryKey() {
  return ['api2', '/api2/json/apiUsageHistoryAggregate'] as const
}

export function getApi2JsonApiUsageHistoryAggregateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api2.json.apiUsageHistoryAggregate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonApiUsageHistoryAggregateQueryKey>
  >({
    queryKey: getApi2JsonApiUsageHistoryAggregateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.apiUsageHistoryAggregate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonApiUsageHistoryAggregate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageHistoryAggregateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsageHistoryAggregate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonApiUsageHistoryAggregateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonApiUsageHistoryAggregate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonApiUsageHistoryAggregateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.apiUsageHistoryAggregate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonApiUsageHistoryAggregateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryKey(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
) {
  return [
    'api2',
    '/api2/json/castegroupIndianFull/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
  ] as const
}

export function getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryKey>
  >({
    queryKey: getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .castegroupIndianFull(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonCastegroupIndianFullBatchMutationKey() {
  return ['api2', '/api2/json/castegroupIndianFullBatch', 'POST'] as const
}

export function getPostApi2JsonCastegroupIndianFullBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonCastegroupIndianFullBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.castegroupIndianFullBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonCastegroupIndianFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[0]
          options?: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonCastegroupIndianFullBatchMutationOptions<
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

export function getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryKey(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryKey
    >
  >({
    queryKey: getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .chineseNameCandidates(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonChineseNameCandidatesBatchMutationKey() {
  return ['api2', '/api2/json/chineseNameCandidatesBatch', 'POST'] as const
}

export function getPostApi2JsonChineseNameCandidatesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonChineseNameCandidatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.chineseNameCandidatesBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonChineseNameCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[0]
          options?: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonChineseNameCandidatesBatchMutationOptions<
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

export function getPostApi2JsonChineseNameCandidatesGenderBatchMutationKey() {
  return ['api2', '/api2/json/chineseNameCandidatesGenderBatch', 'POST'] as const
}

export function getPostApi2JsonChineseNameCandidatesGenderBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonChineseNameCandidatesGenderBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.chineseNameCandidatesGenderBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonChineseNameCandidatesGenderBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[0]
          options?: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonChineseNameCandidatesGenderBatchMutationOptions<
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

export function getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryKey(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameGenderCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}/{knownGender}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryKey
    >
  >({
    queryKey:
      getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .chineseNameGenderCandidates(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryKey(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameMatch/{chineseSurnameLatin}/{chineseGivenNameLatin}/{chineseName}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryKey
    >
  >({
    queryKey:
      getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .chineseNameMatch(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonChineseNameMatchBatchMutationKey() {
  return ['api2', '/api2/json/chineseNameMatchBatch', 'POST'] as const
}

export function getPostApi2JsonChineseNameMatchBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonChineseNameMatchBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.chineseNameMatchBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonChineseNameMatchBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[0]
          options?: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonChineseNameMatchBatchMutationOptions<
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

export function getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryKey(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/corridor/{countryIso2From}/{firstNameFrom}/{lastNameFrom}/{countryIso2To}/{firstNameTo}/{lastNameTo}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
  ] as const
}

export function getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryKey
    >
  >({
    queryKey:
      getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .corridor(params)(params2)(params3)(params4)(params5)(params6)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonCorridorBatchMutationKey() {
  return ['api2', '/api2/json/corridorBatch', 'POST'] as const
}

export function getPostApi2JsonCorridorBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.corridorBatch.post>[0]
      options?: Parameters<typeof client.api2.json.corridorBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonCorridorBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.corridorBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonCorridorBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.corridorBatch.post>[0]
          options?: Parameters<typeof client.api2.json.corridorBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonCorridorBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonCountryPersonalNameFullQueryKey(
  params: Parameters<typeof client.api2.json.country>[0],
) {
  return ['api2', '/api2/json/country/{personalNameFull}', params] as const
}

export function getApi2JsonCountryPersonalNameFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.country>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.country>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonCountryPersonalNameFullQueryKey>
  >({
    queryKey: getApi2JsonCountryPersonalNameFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .country(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonCountryPersonalNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.country>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonCountryPersonalNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.country>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonCountryPersonalNameFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonCountryPersonalNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.country>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonCountryPersonalNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.country>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonCountryPersonalNameFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonCountryBatchMutationKey() {
  return ['api2', '/api2/json/countryBatch', 'POST'] as const
}

export function getPostApi2JsonCountryBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.countryBatch.post>[0]
      options?: Parameters<typeof client.api2.json.countryBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonCountryBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.countryBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonCountryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.countryBatch.post>[0]
          options?: Parameters<typeof client.api2.json.countryBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonCountryBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
) {
  return [
    'api2',
    '/api2/json/diaspora/{countryIso2}/{firstName}/{lastName}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .diaspora(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonDiasporaCountryIso2FirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonDiasporaCountryIso2FirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonDiasporaCountryIso2FirstNameLastNameQueryOptions<TData, TError>(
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

export function getPostApi2JsonDiasporaBatchMutationKey() {
  return ['api2', '/api2/json/diasporaBatch', 'POST'] as const
}

export function getPostApi2JsonDiasporaBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.diasporaBatch.post>[0]
      options?: Parameters<typeof client.api2.json.diasporaBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonDiasporaBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.diasporaBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonDiasporaBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.diasporaBatch.post>[0]
          options?: Parameters<typeof client.api2.json.diasporaBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonDiasporaBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonGenderFirstNameQueryKey(
  params: Parameters<typeof client.api2.json.gender>[0],
) {
  return ['api2', '/api2/json/gender/{firstName}', params] as const
}

export function getApi2JsonGenderFirstNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.gender>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderFirstNameQueryKey>
  >({
    queryKey: getApi2JsonGenderFirstNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .gender(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderFirstName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFirstNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.gender>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderFirstNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderFirstName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFirstNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.gender>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderFirstNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonGenderFirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
) {
  return ['api2', '/api2/json/gender/{firstName}/{lastName}', params, params2] as const
}

export function getApi2JsonGenderFirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderFirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonGenderFirstNameLastNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .gender(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderBatchMutationKey() {
  return ['api2', '/api2/json/genderBatch', 'POST'] as const
}

export function getPostApi2JsonGenderBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonGenderChineseNameChineseNameQueryKey(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
) {
  return ['api2', '/api2/json/genderChineseName/{chineseName}', params] as const
}

export function getApi2JsonGenderChineseNameChineseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.genderChineseName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderChineseNameChineseNameQueryKey>
  >({
    queryKey: getApi2JsonGenderChineseNameChineseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderChineseName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderChineseNameBatchMutationKey() {
  return ['api2', '/api2/json/genderChineseNameBatch', 'POST'] as const
}

export function getPostApi2JsonGenderChineseNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderChineseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderChineseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderChineseNameBatchMutationOptions<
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

export function getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryKey(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
) {
  return [
    'api2',
    '/api2/json/genderChineseNamePinyin/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryKey
    >
  >({
    queryKey: getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderChineseNamePinyin(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderChineseNamePinyinBatchMutationKey() {
  return ['api2', '/api2/json/genderChineseNamePinyinBatch', 'POST'] as const
}

export function getPostApi2JsonGenderChineseNamePinyinBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderChineseNamePinyinBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderChineseNamePinyinBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderChineseNamePinyinBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderChineseNamePinyinBatchMutationOptions<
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

export function getApi2JsonGenderFullFullNameQueryKey(
  params: Parameters<typeof client.api2.json.genderFull>[0],
) {
  return ['api2', '/api2/json/genderFull/{fullName}', params] as const
}

export function getApi2JsonGenderFullFullNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFull>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.genderFull>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderFullFullNameQueryKey>
  >({
    queryKey: getApi2JsonGenderFullFullNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderFull(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderFullFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFull>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFullFullNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderFull>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderFullFullNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderFullFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFull>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFullFullNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderFull>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderFullFullNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderFullBatchMutationKey() {
  return ['api2', '/api2/json/genderFullBatch', 'POST'] as const
}

export function getPostApi2JsonGenderFullBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderFullBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderFullBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderFullBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderFullBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderFullBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderFullBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonGenderFullGeoFullNameCountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
) {
  return ['api2', '/api2/json/genderFullGeo/{fullName}/{countryIso2}', params, params2] as const
}

export function getApi2JsonGenderFullGeoFullNameCountryIso2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderFullGeoFullNameCountryIso2QueryKey>
  >({
    queryKey: getApi2JsonGenderFullGeoFullNameCountryIso2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderFullGeo(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderFullGeoFullNameCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFullGeoFullNameCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderFullGeoFullNameCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderFullGeoFullNameCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderFullGeoFullNameCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderFullGeoFullNameCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderFullGeoBatchMutationKey() {
  return ['api2', '/api2/json/genderFullGeoBatch', 'POST'] as const
}

export function getPostApi2JsonGenderFullGeoBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderFullGeoBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderFullGeoBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderFullGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderFullGeoBatchMutationOptions<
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

export function getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
) {
  return [
    'api2',
    '/api2/json/genderGeo/{firstName}/{lastName}/{countryIso2}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryKey>
  >({
    queryKey: getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderGeo(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderGeoFirstNameLastNameCountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonGenderGeoFirstNameLastNameCountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderGeoFirstNameLastNameCountryIso2QueryOptions<TData, TError>(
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

export function getPostApi2JsonGenderGeoBatchMutationKey() {
  return ['api2', '/api2/json/genderGeoBatch', 'POST'] as const
}

export function getPostApi2JsonGenderGeoBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderGeoBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderGeoBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderGeoBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderGeoBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderGeoBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderGeoBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderGeoBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryKey(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
) {
  return [
    'api2',
    '/api2/json/genderJapaneseName/{japaneseSurname}/{japaneseGivenName}',
    params,
    params2,
  ] as const
}

export function getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryKey>
  >({
    queryKey: getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderJapaneseName(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderJapaneseNameBatchMutationKey() {
  return ['api2', '/api2/json/genderJapaneseNameBatch', 'POST'] as const
}

export function getPostApi2JsonGenderJapaneseNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderJapaneseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderJapaneseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderJapaneseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderJapaneseNameBatchMutationOptions<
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

export function getApi2JsonGenderJapaneseNameFullJapaneseNameQueryKey(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
) {
  return ['api2', '/api2/json/genderJapaneseNameFull/{japaneseName}', params] as const
}

export function getApi2JsonGenderJapaneseNameFullJapaneseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonGenderJapaneseNameFullJapaneseNameQueryKey>
  >({
    queryKey: getApi2JsonGenderJapaneseNameFullJapaneseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .genderJapaneseNameFull(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonGenderJapaneseNameFullJapaneseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderJapaneseNameFullJapaneseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonGenderJapaneseNameFullJapaneseNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonGenderJapaneseNameFullJapaneseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonGenderJapaneseNameFullJapaneseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonGenderJapaneseNameFullJapaneseNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonGenderJapaneseNameFullBatchMutationKey() {
  return ['api2', '/api2/json/genderJapaneseNameFullBatch', 'POST'] as const
}

export function getPostApi2JsonGenderJapaneseNameFullBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonGenderJapaneseNameFullBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.genderJapaneseNameFullBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonGenderJapaneseNameFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[0]
          options?: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonGenderJapaneseNameFullBatchMutationOptions<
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

export function getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchMutationKey() {
  return ['api2', '/api2/json/japaneseNameGenderKanjiCandidatesBatch', 'POST'] as const
}

export function getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonJapaneseNameGenderKanjiCandidatesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[0]
          options?: Parameters<
            typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post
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
  const mutationDefaults = getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchMutationOptions<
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

export function getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryKey(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryKey
    >
  >({
    queryKey:
      getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .japaneseNameKanjiCandidates(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryKey(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{knownGender}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryKey
    >
  >({
    queryKey:
      getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .japaneseNameKanjiCandidates(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonJapaneseNameKanjiCandidatesBatchMutationKey() {
  return ['api2', '/api2/json/japaneseNameKanjiCandidatesBatch', 'POST'] as const
}

export function getPostApi2JsonJapaneseNameKanjiCandidatesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonJapaneseNameKanjiCandidatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.japaneseNameKanjiCandidatesBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonJapaneseNameKanjiCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[0]
          options?: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonJapaneseNameKanjiCandidatesBatchMutationOptions<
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

export function getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryKey(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameLatinCandidates/{japaneseSurnameKanji}/{japaneseGivenNameKanji}',
    params,
    params2,
  ] as const
}

export function getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryKey
    >
  >({
    queryKey:
      getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .japaneseNameLatinCandidates(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonJapaneseNameLatinCandidatesBatchMutationKey() {
  return ['api2', '/api2/json/japaneseNameLatinCandidatesBatch', 'POST'] as const
}

export function getPostApi2JsonJapaneseNameLatinCandidatesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonJapaneseNameLatinCandidatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.japaneseNameLatinCandidatesBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonJapaneseNameLatinCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[0]
          options?: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonJapaneseNameLatinCandidatesBatchMutationOptions<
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

export function getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameMatch/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
    >
  >({
    queryKey:
      getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .japaneseNameMatch(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonJapaneseNameMatchBatchMutationKey() {
  return ['api2', '/api2/json/japaneseNameMatchBatch', 'POST'] as const
}

export function getPostApi2JsonJapaneseNameMatchBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonJapaneseNameMatchBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.japaneseNameMatchBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonJapaneseNameMatchBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[0]
          options?: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonJapaneseNameMatchBatchMutationOptions<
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

export function getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameMatchFeedbackLoop/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
    >
  >({
    queryKey:
      getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .japaneseNameMatchFeedbackLoop(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonLearnableSourceLearnableTokenQueryKey(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
) {
  return [
    'api2',
    '/api2/json/learnable/{source}/{learnable}/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonLearnableSourceLearnableTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonLearnableSourceLearnableTokenQueryKey>
  >({
    queryKey: getApi2JsonLearnableSourceLearnableTokenQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .learnable(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonLearnableSourceLearnableToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonLearnableSourceLearnableTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonLearnableSourceLearnableTokenQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonLearnableSourceLearnableToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonLearnableSourceLearnableTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonLearnableSourceLearnableTokenQueryOptions<TData, TError>(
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

export function getApi2JsonNameTypeProperNounQueryKey(
  params: Parameters<typeof client.api2.json.nameType>[0],
) {
  return ['api2', '/api2/json/nameType/{properNoun}', params] as const
}

export function getApi2JsonNameTypeProperNounQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameType>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.nameType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonNameTypeProperNounQueryKey>
  >({
    queryKey: getApi2JsonNameTypeProperNounQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .nameType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonNameTypeProperNoun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonNameTypeProperNounQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.nameType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonNameTypeProperNounQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonNameTypeProperNoun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonNameTypeProperNounQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.nameType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonNameTypeProperNounQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonNameTypeBatchMutationKey() {
  return ['api2', '/api2/json/nameTypeBatch', 'POST'] as const
}

export function getPostApi2JsonNameTypeBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.nameTypeBatch.post>[0]
      options?: Parameters<typeof client.api2.json.nameTypeBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonNameTypeBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.nameTypeBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonNameTypeBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.nameTypeBatch.post>[0]
          options?: Parameters<typeof client.api2.json.nameTypeBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonNameTypeBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonNameTypeGeoProperNounCountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
) {
  return ['api2', '/api2/json/nameTypeGeo/{properNoun}/{countryIso2}', params, params2] as const
}

export function getApi2JsonNameTypeGeoProperNounCountryIso2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonNameTypeGeoProperNounCountryIso2QueryKey>
  >({
    queryKey: getApi2JsonNameTypeGeoProperNounCountryIso2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .nameTypeGeo(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonNameTypeGeoProperNounCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonNameTypeGeoProperNounCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonNameTypeGeoProperNounCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonNameTypeGeoProperNounCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonNameTypeGeoProperNounCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonNameTypeGeoProperNounCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonNameTypeGeoBatchMutationKey() {
  return ['api2', '/api2/json/nameTypeGeoBatch', 'POST'] as const
}

export function getPostApi2JsonNameTypeGeoBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonNameTypeGeoBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.nameTypeGeoBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonNameTypeGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[0]
          options?: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonNameTypeGeoBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonOriginFirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
) {
  return ['api2', '/api2/json/origin/{firstName}/{lastName}', params, params2] as const
}

export function getApi2JsonOriginFirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonOriginFirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonOriginFirstNameLastNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .origin(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonOriginFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonOriginFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonOriginFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonOriginFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonOriginFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonOriginFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonOriginBatchMutationKey() {
  return ['api2', '/api2/json/originBatch', 'POST'] as const
}

export function getPostApi2JsonOriginBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.originBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.originBatch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.originBatch.post>[0]
      options?: Parameters<typeof client.api2.json.originBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonOriginBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.originBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonOriginBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.originBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.originBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.originBatch.post>[0]
          options?: Parameters<typeof client.api2.json.originBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonOriginBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonParseChineseNameChineseNameQueryKey(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
) {
  return ['api2', '/api2/json/parseChineseName/{chineseName}', params] as const
}

export function getApi2JsonParseChineseNameChineseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.parseChineseName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonParseChineseNameChineseNameQueryKey>
  >({
    queryKey: getApi2JsonParseChineseNameChineseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .parseChineseName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonParseChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonParseChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonParseChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonParseChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonParseChineseNameBatchMutationKey() {
  return ['api2', '/api2/json/parseChineseNameBatch', 'POST'] as const
}

export function getPostApi2JsonParseChineseNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonParseChineseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.parseChineseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonParseChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonParseChineseNameBatchMutationOptions<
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

export function getApi2JsonParseJapaneseNameJapaneseNameQueryKey(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
) {
  return ['api2', '/api2/json/parseJapaneseName/{japaneseName}', params] as const
}

export function getApi2JsonParseJapaneseNameJapaneseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonParseJapaneseNameJapaneseNameQueryKey>
  >({
    queryKey: getApi2JsonParseJapaneseNameJapaneseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .parseJapaneseName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonParseJapaneseNameJapaneseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseJapaneseNameJapaneseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonParseJapaneseNameJapaneseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonParseJapaneseNameJapaneseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseJapaneseNameJapaneseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonParseJapaneseNameJapaneseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonParseJapaneseNameBatchMutationKey() {
  return ['api2', '/api2/json/parseJapaneseNameBatch', 'POST'] as const
}

export function getPostApi2JsonParseJapaneseNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonParseJapaneseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.parseJapaneseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonParseJapaneseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonParseJapaneseNameBatchMutationOptions<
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

export function getApi2JsonParseNameNameFullQueryKey(
  params: Parameters<typeof client.api2.json.parseName>[0],
) {
  return ['api2', '/api2/json/parseName/{nameFull}', params] as const
}

export function getApi2JsonParseNameNameFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.parseName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonParseNameNameFullQueryKey>
  >({
    queryKey: getApi2JsonParseNameNameFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .parseName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonParseNameNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseNameNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonParseNameNameFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonParseNameNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseNameNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.parseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonParseNameNameFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonParseNameNameFullCountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
) {
  return ['api2', '/api2/json/parseName/{nameFull}/{countryIso2}', params, params2] as const
}

export function getApi2JsonParseNameNameFullCountryIso2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonParseNameNameFullCountryIso2QueryKey>
  >({
    queryKey: getApi2JsonParseNameNameFullCountryIso2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .parseName(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonParseNameNameFullCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseNameNameFullCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonParseNameNameFullCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonParseNameNameFullCountryIso2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonParseNameNameFullCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonParseNameNameFullCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonParseNameBatchMutationKey() {
  return ['api2', '/api2/json/parseNameBatch', 'POST'] as const
}

export function getPostApi2JsonParseNameBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.parseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonParseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.parseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonParseNameBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.parseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.parseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonParseNameBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApi2JsonParseNameGeoBatchMutationKey() {
  return ['api2', '/api2/json/parseNameGeoBatch', 'POST'] as const
}

export function getPostApi2JsonParseNameGeoBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonParseNameGeoBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.parseNameGeoBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonParseNameGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[0]
          options?: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonParseNameGeoBatchMutationOptions<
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

export function getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryKey(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
) {
  return [
    'api2',
    '/api2/json/phoneCode/{firstName}/{lastName}/{phoneNumber}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryKey>
  >({
    queryKey: getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .phoneCode(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonPhoneCodeFirstNameLastNamePhoneNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonPhoneCodeFirstNameLastNamePhoneNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonPhoneCodeFirstNameLastNamePhoneNumberQueryOptions<TData, TError>(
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

export function getPostApi2JsonPhoneCodeBatchMutationKey() {
  return ['api2', '/api2/json/phoneCodeBatch', 'POST'] as const
}

export function getPostApi2JsonPhoneCodeBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.phoneCodeBatch.post>[0]
      options?: Parameters<typeof client.api2.json.phoneCodeBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonPhoneCodeBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.phoneCodeBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonPhoneCodeBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.phoneCodeBatch.post>[0]
          options?: Parameters<typeof client.api2.json.phoneCodeBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonPhoneCodeBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
) {
  return [
    'api2',
    '/api2/json/phoneCodeGeo/{firstName}/{lastName}/{phoneNumber}/{countryIso2}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryKey>
  >({
    queryKey: getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .phoneCodeGeo(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2QueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonPhoneCodeGeoBatchMutationKey() {
  return ['api2', '/api2/json/phoneCodeGeoBatch', 'POST'] as const
}

export function getPostApi2JsonPhoneCodeGeoBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonPhoneCodeGeoBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.phoneCodeGeoBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonPhoneCodeGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[0]
          options?: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonPhoneCodeGeoBatchMutationOptions<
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

export function getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryKey(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/phoneCodeGeoFeedbackLoop/{firstName}/{lastName}/{phoneNumber}/{phoneNumberE164}/{countryIso2}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryKey
    >
  >({
    queryKey:
      getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .phoneCodeGeoFeedbackLoop(params)(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2QueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonPinyinChineseNameChineseNameQueryKey(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
) {
  return ['api2', '/api2/json/pinyinChineseName/{chineseName}', params] as const
}

export function getApi2JsonPinyinChineseNameChineseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonPinyinChineseNameChineseNameQueryKey>
  >({
    queryKey: getApi2JsonPinyinChineseNameChineseNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .pinyinChineseName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonPinyinChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPinyinChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonPinyinChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonPinyinChineseNameChineseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonPinyinChineseNameChineseNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonPinyinChineseNameChineseNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonPinyinChineseNameBatchMutationKey() {
  return ['api2', '/api2/json/pinyinChineseNameBatch', 'POST'] as const
}

export function getPostApi2JsonPinyinChineseNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonPinyinChineseNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.pinyinChineseNameBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonPinyinChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[0]
          options?: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonPinyinChineseNameBatchMutationOptions<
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

export function getApi2JsonRegionsQueryKey() {
  return ['api2', '/api2/json/regions'] as const
}

export function getApi2JsonRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonRegionsQueryKey>
  >({
    queryKey: getApi2JsonRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryKey(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
) {
  return [
    'api2',
    '/api2/json/religionFull/{countryIso2}/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryKey>
  >({
    queryKey: getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .religionFull(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonReligionFullBatchMutationKey() {
  return ['api2', '/api2/json/religionFullBatch', 'POST'] as const
}

export function getPostApi2JsonReligionFullBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.religionFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.religionFullBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonReligionFullBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.religionFullBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonReligionFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.religionFullBatch.post>[0]
          options?: Parameters<typeof client.api2.json.religionFullBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonReligionFullBatchMutationOptions<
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

export function getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryKey(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
) {
  return [
    'api2',
    '/api2/json/religionIndianFull/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
  ] as const
}

export function getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryKey>
  >({
    queryKey: getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .religionIndianFull(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonReligionIndianFullBatchMutationKey() {
  return ['api2', '/api2/json/religionIndianFullBatch', 'POST'] as const
}

export function getPostApi2JsonReligionIndianFullBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonReligionIndianFullBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.religionIndianFullBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonReligionIndianFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[0]
          options?: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonReligionIndianFullBatchMutationOptions<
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

export function getApi2JsonSoftwareVersionQueryKey() {
  return ['api2', '/api2/json/softwareVersion'] as const
}

export function getApi2JsonSoftwareVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>['error'], null>,
>(options?: Parameters<typeof client.api2.json.softwareVersion.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonSoftwareVersionQueryKey>
  >({
    queryKey: getApi2JsonSoftwareVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json.softwareVersion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonSoftwareVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSoftwareVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.softwareVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApi2JsonSoftwareVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi2JsonSoftwareVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSoftwareVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api2.json.softwareVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApi2JsonSoftwareVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
) {
  return [
    'api2',
    '/api2/json/subclassification/{countryIso2}/{firstName}/{lastName}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .subclassification(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonSubclassificationCountryIso2FirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonSubclassificationCountryIso2FirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonSubclassificationCountryIso2FirstNameLastNameQueryOptions<TData, TError>(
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

export function getPostApi2JsonSubclassificationBatchMutationKey() {
  return ['api2', '/api2/json/subclassificationBatch', 'POST'] as const
}

export function getPostApi2JsonSubclassificationBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.subclassificationBatch.post>[0]
      options?: Parameters<typeof client.api2.json.subclassificationBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonSubclassificationBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.subclassificationBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonSubclassificationBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.subclassificationBatch.post>[0]
          options?: Parameters<typeof client.api2.json.subclassificationBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonSubclassificationBatchMutationOptions<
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

export function getApi2JsonSubclassificationIndianFirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
) {
  return [
    'api2',
    '/api2/json/subclassificationIndian/{firstName}/{lastName}',
    params,
    params2,
  ] as const
}

export function getApi2JsonSubclassificationIndianFirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonSubclassificationIndianFirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonSubclassificationIndianFirstNameLastNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .subclassificationIndian(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonSubclassificationIndianFirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSubclassificationIndianFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonSubclassificationIndianFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonSubclassificationIndianFirstNameLastName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonSubclassificationIndianFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonSubclassificationIndianFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonSubclassificationIndianBatchMutationKey() {
  return ['api2', '/api2/json/subclassificationIndianBatch', 'POST'] as const
}

export function getPostApi2JsonSubclassificationIndianBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[0]
      options?: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonSubclassificationIndianBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.subclassificationIndianBatch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonSubclassificationIndianBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[0]
          options?: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonSubclassificationIndianBatchMutationOptions<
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

export function getApi2JsonTaxonomyClassesClassifierNameQueryKey(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
) {
  return ['api2', '/api2/json/taxonomyClasses/{classifierName}', params] as const
}

export function getApi2JsonTaxonomyClassesClassifierNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
  options?: Parameters<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonTaxonomyClassesClassifierNameQueryKey>
  >({
    queryKey: getApi2JsonTaxonomyClassesClassifierNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .taxonomyClasses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonTaxonomyClassesClassifierName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonTaxonomyClassesClassifierNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonTaxonomyClassesClassifierNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonTaxonomyClassesClassifierName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonTaxonomyClassesClassifierNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonTaxonomyClassesClassifierNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApi2JsonUsRaceEthnicityFirstNameLastNameQueryKey(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
) {
  return ['api2', '/api2/json/usRaceEthnicity/{firstName}/{lastName}', params, params2] as const
}

export function getApi2JsonUsRaceEthnicityFirstNameLastNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonUsRaceEthnicityFirstNameLastNameQueryKey>
  >({
    queryKey: getApi2JsonUsRaceEthnicityFirstNameLastNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .usRaceEthnicity(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonUsRaceEthnicityFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonUsRaceEthnicityFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonUsRaceEthnicityFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApi2JsonUsRaceEthnicityFirstNameLastName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonUsRaceEthnicityFirstNameLastNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonUsRaceEthnicityFirstNameLastNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApi2JsonUsRaceEthnicityBatchMutationKey() {
  return ['api2', '/api2/json/usRaceEthnicityBatch', 'POST'] as const
}

export function getPostApi2JsonUsRaceEthnicityBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[0]
      options?: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonUsRaceEthnicityBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.usRaceEthnicityBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonUsRaceEthnicityBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[0]
          options?: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonUsRaceEthnicityBatchMutationOptions<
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

export function getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryKey(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
) {
  return [
    'api2',
    '/api2/json/usRaceEthnicityZIP5/{firstName}/{lastName}/{zip5Code}',
    params,
    params2,
    params3,
  ] as const
}

export function getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryKey>
  >({
    queryKey: getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api2.json
        .usRaceEthnicityZIP5(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryOptions<TData, TError>(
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

export function useSuspenseApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeQueryOptions<TData, TError>(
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

export function getPostApi2JsonUsZipRaceEthnicityBatchMutationKey() {
  return ['api2', '/api2/json/usZipRaceEthnicityBatch', 'POST'] as const
}

export function getPostApi2JsonUsZipRaceEthnicityBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[0]
      options?: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi2JsonUsZipRaceEthnicityBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api2.json.usZipRaceEthnicityBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApi2JsonUsZipRaceEthnicityBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[0]
          options?: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApi2JsonUsZipRaceEthnicityBatchMutationOptions<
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
