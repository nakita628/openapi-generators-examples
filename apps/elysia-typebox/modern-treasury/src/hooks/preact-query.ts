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

export function getApiKey() {
  return ['api'] as const
}

export function getApiAccountCollectionFlowsQueryKey(
  options?: Parameters<typeof client.api.account_collection_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/account_collection_flows', keyArgs] as const
}

export function getApiAccountCollectionFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.account_collection_flows.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountCollectionFlowsQueryKey>
  >({
    queryKey: getApiAccountCollectionFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account_collection_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountCollectionFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountCollectionFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account_collection_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAccountCollectionFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAccountCollectionFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountCollectionFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account_collection_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAccountCollectionFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAccountCollectionFlowsMutationKey() {
  return ['api', '/api/account_collection_flows', 'POST'] as const
}

export function getPostApiAccountCollectionFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.account_collection_flows.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.account_collection_flows.post>[0]
      options?: Parameters<typeof client.api.account_collection_flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAccountCollectionFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.account_collection_flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAccountCollectionFlows<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.account_collection_flows.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.account_collection_flows.post>[0]
          options?: Parameters<typeof client.api.account_collection_flows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAccountCollectionFlowsMutationOptions<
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

export function getApiAccountCollectionFlowsIdQueryKey(
  params: Parameters<typeof client.api.account_collection_flows>[0],
) {
  return ['api', '/api/account_collection_flows/{id}', params] as const
}

export function getApiAccountCollectionFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountCollectionFlowsIdQueryKey>
  >({
    queryKey: getApiAccountCollectionFlowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .account_collection_flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountCollectionFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountCollectionFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAccountCollectionFlowsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAccountCollectionFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountCollectionFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAccountCollectionFlowsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiAccountCollectionFlowsIdMutationKey() {
  return ['api', '/api/account_collection_flows/{id}', 'PATCH'] as const
}

export function getPatchApiAccountCollectionFlowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.account_collection_flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAccountCollectionFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.account_collection_flows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAccountCollectionFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiAccountCollectionFlowsIdMutationOptions<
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

export function getApiBulkRequestsQueryKey(
  options?: Parameters<typeof client.api.bulk_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk_requests', keyArgs] as const
}

export function getApiBulkRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.bulk_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.bulk_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkRequestsQueryKey>
  >({
    queryKey: getApiBulkRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.bulk_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiBulkRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.bulk_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBulkRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBulkRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.bulk_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBulkRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiBulkRequestsMutationKey() {
  return ['api', '/api/bulk_requests', 'POST'] as const
}

export function getPostApiBulkRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.bulk_requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.bulk_requests.post>[0]
      options?: Parameters<typeof client.api.bulk_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBulkRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bulk_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBulkRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.bulk_requests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.bulk_requests.post>[0]
          options?: Parameters<typeof client.api.bulk_requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiBulkRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBulkRequestsIdQueryKey(
  params: Parameters<typeof client.api.bulk_requests>[0],
) {
  return ['api', '/api/bulk_requests/{id}', params] as const
}

export function getApiBulkRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_requests>[0],
  options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkRequestsIdQueryKey>
  >({
    queryKey: getApiBulkRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .bulk_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiBulkRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBulkRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBulkRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBulkRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBulkResultsQueryKey(
  options?: Parameters<typeof client.api.bulk_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk_results', keyArgs] as const
}

export function getApiBulkResultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(options?: Parameters<typeof client.api.bulk_results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkResultsQueryKey>
  >({
    queryKey: getApiBulkResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.bulk_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiBulkResults<
  TData = Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBulkResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBulkResults<
  TData = Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBulkResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBulkResultsIdQueryKey(params: Parameters<typeof client.api.bulk_results>[0]) {
  return ['api', '/api/bulk_results/{id}', params] as const
}

export function getApiBulkResultsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_results>[0],
  options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkResultsIdQueryKey>
  >({
    queryKey: getApiBulkResultsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .bulk_results(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiBulkResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_results>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBulkResultsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBulkResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_results>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBulkResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBulkResultsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCasesQueryKey(options?: Parameters<typeof client.api.cases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cases', keyArgs] as const
}

export function getApiCasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCasesQueryKey>
  >({
    queryKey: getApiCasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCases<
  TData = Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCases<
  TData = Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCasesIdQueryKey(params: Parameters<typeof client.api.cases>[0]) {
  return ['api', '/api/cases/{id}', params] as const
}

export function getApiCasesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cases>[0],
  options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCasesIdQueryKey>
  >({
    queryKey: getApiCasesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiConnectionLegalEntitiesQueryKey(
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/connection_legal_entities', keyArgs] as const
}

export function getApiConnectionLegalEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.connection_legal_entities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConnectionLegalEntitiesQueryKey>
  >({
    queryKey: getApiConnectionLegalEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.connection_legal_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConnectionLegalEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionLegalEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connection_legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConnectionLegalEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConnectionLegalEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionLegalEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connection_legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConnectionLegalEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiConnectionLegalEntitiesMutationKey() {
  return ['api', '/api/connection_legal_entities', 'POST'] as const
}

export function getPostApiConnectionLegalEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.connection_legal_entities.post>[0]
      options?: Parameters<typeof client.api.connection_legal_entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConnectionLegalEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connection_legal_entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConnectionLegalEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.connection_legal_entities.post>[0]
          options?: Parameters<typeof client.api.connection_legal_entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConnectionLegalEntitiesMutationOptions<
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

export function getApiConnectionLegalEntitiesIdQueryKey(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
) {
  return ['api', '/api/connection_legal_entities/{id}', params] as const
}

export function getApiConnectionLegalEntitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConnectionLegalEntitiesIdQueryKey>
  >({
    queryKey: getApiConnectionLegalEntitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .connection_legal_entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiConnectionLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiConnectionLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiConnectionLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiConnectionLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiConnectionLegalEntitiesIdMutationKey() {
  return ['api', '/api/connection_legal_entities/{id}', 'PATCH'] as const
}

export function getPatchApiConnectionLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.connection_legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConnectionLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .connection_legal_entities(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConnectionLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiConnectionLegalEntitiesIdMutationOptions<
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

export function getApiConnectionsQueryKey(
  options?: Parameters<typeof client.api.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/connections', keyArgs] as const
}

export function getApiConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.api.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConnectionsQueryKey>
  >({
    queryKey: getApiConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConnections<
  TData = Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConnections<
  TData = Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCounterpartiesQueryKey(
  options?: Parameters<typeof client.api.counterparties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/counterparties', keyArgs] as const
}

export function getApiCounterpartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.counterparties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.get>>['error'], null>,
>(options?: Parameters<typeof client.api.counterparties.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCounterpartiesQueryKey>
  >({
    queryKey: getApiCounterpartiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.counterparties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCounterparties<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.counterparties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCounterpartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.counterparties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCounterpartiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCounterparties<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.counterparties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCounterpartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.counterparties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCounterpartiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCounterpartiesMutationKey() {
  return ['api', '/api/counterparties', 'POST'] as const
}

export function getPostApiCounterpartiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.counterparties.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.counterparties.post>[0]
      options?: Parameters<typeof client.api.counterparties.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCounterpartiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.counterparties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCounterparties<
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.counterparties.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.counterparties.post>[0]
          options?: Parameters<typeof client.api.counterparties.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCounterpartiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCounterpartiesIdQueryKey(
  params: Parameters<typeof client.api.counterparties>[0],
) {
  return ['api', '/api/counterparties/{id}', params] as const
}

export function getApiCounterpartiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCounterpartiesIdQueryKey>
  >({
    queryKey: getApiCounterpartiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .counterparties(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCounterpartiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCounterpartiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCounterpartiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCounterpartiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCounterpartiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCounterpartiesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiCounterpartiesIdMutationKey() {
  return ['api', '/api/counterparties/{id}', 'DELETE'] as const
}

export function getDeleteApiCounterpartiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.counterparties>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCounterpartiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.counterparties(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCounterpartiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCounterpartiesIdMutationKey() {
  return ['api', '/api/counterparties/{id}', 'PATCH'] as const
}

export function getPatchApiCounterpartiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.counterparties>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCounterpartiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.counterparties(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCounterpartiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCounterpartiesIdCollectAccountMutationKey() {
  return ['api', '/api/counterparties/{id}/collect_account', 'POST'] as const
}

export function getPostApiCounterpartiesIdCollectAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.counterparties>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.counterparties>['collect_account']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.counterparties>['collect_account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCounterpartiesIdCollectAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .counterparties(params)
        .collect_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCounterpartiesIdCollectAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.counterparties>['collect_account']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.counterparties>['collect_account']['post']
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
  const mutationDefaults = getPostApiCounterpartiesIdCollectAccountMutationOptions<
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

export function getApiDocumentsQueryKey(options?: Parameters<typeof client.api.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents', keyArgs] as const
}

export function getApiDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.api.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentsQueryKey>
  >({
    queryKey: getApiDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiDocumentsMutationKey() {
  return ['api', '/api/documents', 'POST'] as const
}

export function getPostApiDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.documents.post>[0]
      options?: Parameters<typeof client.api.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.documents.post>[0]
          options?: Parameters<typeof client.api.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDocumentsIdQueryKey(params: Parameters<typeof client.api.documents>[0]) {
  return ['api', '/api/documents/{id}', params] as const
}

export function getApiDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentsIdQueryKey>
  >({
    queryKey: getApiDocumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDocumentsIdDownloadQueryKey(
  params: Parameters<typeof client.api.documents>[0],
) {
  return ['api', '/api/documents/{id}/download', params] as const
}

export function getApiDocumentsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentsIdDownloadQueryKey>
  >({
    queryKey: getApiDocumentsIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .documents(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDocumentsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDocumentsIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiEmbeddableFlowsQueryKey(
  options?: Parameters<typeof client.api.embeddable_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/embeddable_flows', keyArgs] as const
}

export function getApiEmbeddableFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>['error'], null>,
>(options?: Parameters<typeof client.api.embeddable_flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmbeddableFlowsQueryKey>
  >({
    queryKey: getApiEmbeddableFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.embeddable_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEmbeddableFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddableFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddable_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEmbeddableFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEmbeddableFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddableFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddable_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEmbeddableFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEmbeddableFlowsMutationKey() {
  return ['api', '/api/embeddable_flows', 'POST'] as const
}

export function getPostApiEmbeddableFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.embeddable_flows.post>[0]
      options?: Parameters<typeof client.api.embeddable_flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmbeddableFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.embeddable_flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmbeddableFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.embeddable_flows.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.embeddable_flows.post>[0]
          options?: Parameters<typeof client.api.embeddable_flows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmbeddableFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEmbeddableFlowsIdQueryKey(
  params: Parameters<typeof client.api.embeddable_flows>[0],
) {
  return ['api', '/api/embeddable_flows/{id}', params] as const
}

export function getApiEmbeddableFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmbeddableFlowsIdQueryKey>
  >({
    queryKey: getApiEmbeddableFlowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .embeddable_flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEmbeddableFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddableFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEmbeddableFlowsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEmbeddableFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmbeddableFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEmbeddableFlowsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiEmbeddableFlowsIdMutationKey() {
  return ['api', '/api/embeddable_flows/{id}', 'PATCH'] as const
}

export function getPatchApiEmbeddableFlowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.embeddable_flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEmbeddableFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.embeddable_flows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEmbeddableFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiEmbeddableFlowsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiEventsQueryKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function getApiEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >({
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiEventsIdQueryKey(params: Parameters<typeof client.api.events>[0]) {
  return ['api', '/api/events/{id}', params] as const
}

export function getApiEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: Parameters<ReturnType<typeof client.api.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsIdQueryKey>
  >({
    queryKey: getApiEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiExpectedPaymentsQueryKey(
  options?: Parameters<typeof client.api.expected_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/expected_payments', keyArgs] as const
}

export function getApiExpectedPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.expected_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.expected_payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.expected_payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExpectedPaymentsQueryKey>
  >({
    queryKey: getApiExpectedPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.expected_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiExpectedPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.expected_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.expected_payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExpectedPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.expected_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiExpectedPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiExpectedPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.expected_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.expected_payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExpectedPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.expected_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiExpectedPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiExpectedPaymentsMutationKey() {
  return ['api', '/api/expected_payments', 'POST'] as const
}

export function getPostApiExpectedPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.expected_payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.expected_payments.post>[0]
      options?: Parameters<typeof client.api.expected_payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExpectedPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.expected_payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExpectedPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.expected_payments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.expected_payments.post>[0]
          options?: Parameters<typeof client.api.expected_payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiExpectedPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiExpectedPaymentsIdQueryKey(
  params: Parameters<typeof client.api.expected_payments>[0],
) {
  return ['api', '/api/expected_payments/{id}', params] as const
}

export function getApiExpectedPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExpectedPaymentsIdQueryKey>
  >({
    queryKey: getApiExpectedPaymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .expected_payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiExpectedPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExpectedPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiExpectedPaymentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiExpectedPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExpectedPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiExpectedPaymentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiExpectedPaymentsIdMutationKey() {
  return ['api', '/api/expected_payments/{id}', 'DELETE'] as const
}

export function getDeleteApiExpectedPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.expected_payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiExpectedPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.expected_payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiExpectedPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiExpectedPaymentsIdMutationKey() {
  return ['api', '/api/expected_payments/{id}', 'PATCH'] as const
}

export function getPatchApiExpectedPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.expected_payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiExpectedPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.expected_payments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiExpectedPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiExternalAccountsQueryKey(
  options?: Parameters<typeof client.api.external_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/external_accounts', keyArgs] as const
}

export function getApiExternalAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.external_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.external_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExternalAccountsQueryKey>
  >({
    queryKey: getApiExternalAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.external_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiExternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.external_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.external_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiExternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiExternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.external_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.external_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.external_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiExternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiExternalAccountsMutationKey() {
  return ['api', '/api/external_accounts', 'POST'] as const
}

export function getPostApiExternalAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.external_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.external_accounts.post>[0]
      options?: Parameters<typeof client.api.external_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.external_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.external_accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.external_accounts.post>[0]
          options?: Parameters<typeof client.api.external_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiExternalAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiExternalAccountsIdQueryKey(
  params: Parameters<typeof client.api.external_accounts>[0],
) {
  return ['api', '/api/external_accounts/{id}', params] as const
}

export function getApiExternalAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExternalAccountsIdQueryKey>
  >({
    queryKey: getApiExternalAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .external_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiExternalAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExternalAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiExternalAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiExternalAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiExternalAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiExternalAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiExternalAccountsIdMutationKey() {
  return ['api', '/api/external_accounts/{id}', 'DELETE'] as const
}

export function getDeleteApiExternalAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.external_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiExternalAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.external_accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiExternalAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiExternalAccountsIdMutationKey() {
  return ['api', '/api/external_accounts/{id}', 'PATCH'] as const
}

export function getPatchApiExternalAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.external_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiExternalAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.external_accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiExternalAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiExternalAccountsIdCompleteVerificationMutationKey() {
  return ['api', '/api/external_accounts/{id}/complete_verification', 'POST'] as const
}

export function getPostApiExternalAccountsIdCompleteVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.external_accounts>['complete_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.external_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.external_accounts>['complete_verification']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalAccountsIdCompleteVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .external_accounts(params)
        .complete_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalAccountsIdCompleteVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.external_accounts>['complete_verification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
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
  const mutationDefaults = getPostApiExternalAccountsIdCompleteVerificationMutationOptions<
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

export function getPostApiExternalAccountsIdVerifyMutationKey() {
  return ['api', '/api/external_accounts/{id}/verify', 'POST'] as const
}

export function getPostApiExternalAccountsIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.external_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalAccountsIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.external_accounts(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalAccountsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiExternalAccountsIdVerifyMutationOptions<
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

export function getApiForeignExchangeQuotesQueryKey(
  options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/foreign_exchange_quotes', keyArgs] as const
}

export function getApiForeignExchangeQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiForeignExchangeQuotesQueryKey>
  >({
    queryKey: getApiForeignExchangeQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.foreign_exchange_quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiForeignExchangeQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiForeignExchangeQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiForeignExchangeQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiForeignExchangeQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiForeignExchangeQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiForeignExchangeQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiForeignExchangeQuotesMutationKey() {
  return ['api', '/api/foreign_exchange_quotes', 'POST'] as const
}

export function getPostApiForeignExchangeQuotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.foreign_exchange_quotes.post>[0]
      options?: Parameters<typeof client.api.foreign_exchange_quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiForeignExchangeQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.foreign_exchange_quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiForeignExchangeQuotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.foreign_exchange_quotes.post>[0]
          options?: Parameters<typeof client.api.foreign_exchange_quotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiForeignExchangeQuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiForeignExchangeQuotesIdQueryKey(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
) {
  return ['api', '/api/foreign_exchange_quotes/{id}', params] as const
}

export function getApiForeignExchangeQuotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
  options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiForeignExchangeQuotesIdQueryKey>
  >({
    queryKey: getApiForeignExchangeQuotesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .foreign_exchange_quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiForeignExchangeQuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiForeignExchangeQuotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiForeignExchangeQuotesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiForeignExchangeQuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiForeignExchangeQuotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiForeignExchangeQuotesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiHoldsQueryKey(options?: Parameters<typeof client.api.holds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/holds', keyArgs] as const
}

export function getApiHoldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(options?: Parameters<typeof client.api.holds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHoldsQueryKey>
  >({
    queryKey: getApiHoldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.holds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiHolds<
  TData = Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.holds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiHoldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiHolds<
  TData = Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.holds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiHoldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiHoldsMutationKey() {
  return ['api', '/api/holds', 'POST'] as const
}

export function getPostApiHoldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.holds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.holds.post>[0]
      options?: Parameters<typeof client.api.holds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.holds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.holds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.holds.post>[0]
          options?: Parameters<typeof client.api.holds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiHoldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHoldsIdQueryKey(params: Parameters<typeof client.api.holds>[0]) {
  return ['api', '/api/holds/{id}', params] as const
}

export function getApiHoldsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHoldsIdQueryKey>
  >({
    queryKey: getApiHoldsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .holds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiHoldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHoldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiHoldsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiHoldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiHoldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiHoldsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiHoldsIdMutationKey() {
  return ['api', '/api/holds/{id}', 'PATCH'] as const
}

export function getPatchApiHoldsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.holds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.holds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.holds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiHoldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.holds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiHoldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.holds>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.holds>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiHoldsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiIdentificationsMutationKey() {
  return ['api', '/api/identifications', 'POST'] as const
}

export function getPostApiIdentificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.identifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.identifications.post>[0]
      options?: Parameters<typeof client.api.identifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.identifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.identifications.post>[0]
          options?: Parameters<typeof client.api.identifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentificationsIdQueryKey(
  params: Parameters<typeof client.api.identifications>[0],
) {
  return ['api', '/api/identifications/{id}', params] as const
}

export function getApiIdentificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentificationsIdQueryKey>
  >({
    queryKey: getApiIdentificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .identifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIdentificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIdentificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIdentificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiIdentificationsIdMutationKey() {
  return ['api', '/api/identifications/{id}', 'PATCH'] as const
}

export function getPatchApiIdentificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.identifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.identifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.identifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIdentificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIdentificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.identifications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.identifications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIdentificationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiIncomingPaymentDetailsQueryKey(
  options?: Parameters<typeof client.api.incoming_payment_details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/incoming_payment_details', keyArgs] as const
}

export function getApiIncomingPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.incoming_payment_details.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIncomingPaymentDetailsQueryKey>
  >({
    queryKey: getApiIncomingPaymentDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.incoming_payment_details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIncomingPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIncomingPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.incoming_payment_details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIncomingPaymentDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIncomingPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIncomingPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.incoming_payment_details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIncomingPaymentDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIncomingPaymentDetailsIdQueryKey(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
) {
  return ['api', '/api/incoming_payment_details/{id}', params] as const
}

export function getApiIncomingPaymentDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIncomingPaymentDetailsIdQueryKey>
  >({
    queryKey: getApiIncomingPaymentDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .incoming_payment_details(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIncomingPaymentDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIncomingPaymentDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIncomingPaymentDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIncomingPaymentDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIncomingPaymentDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIncomingPaymentDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiIncomingPaymentDetailsIdMutationKey() {
  return ['api', '/api/incoming_payment_details/{id}', 'PATCH'] as const
}

export function getPatchApiIncomingPaymentDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.incoming_payment_details>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIncomingPaymentDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.incoming_payment_details(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIncomingPaymentDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIncomingPaymentDetailsIdMutationOptions<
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

export function getApiInternalAccountsQueryKey(
  options?: Parameters<typeof client.api.internal_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/internal_accounts', keyArgs] as const
}

export function getApiInternalAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.internal_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.internal_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInternalAccountsQueryKey>
  >({
    queryKey: getApiInternalAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.internal_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.internal_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInternalAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.internal_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInternalAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInternalAccountsMutationKey() {
  return ['api', '/api/internal_accounts', 'POST'] as const
}

export function getPostApiInternalAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.internal_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.internal_accounts.post>[0]
      options?: Parameters<typeof client.api.internal_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInternalAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.internal_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.internal_accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.internal_accounts.post>[0]
          options?: Parameters<typeof client.api.internal_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInternalAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInternalAccountsIdQueryKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
) {
  return ['api', '/api/internal_accounts/{id}', params] as const
}

export function getApiInternalAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInternalAccountsIdQueryKey>
  >({
    queryKey: getApiInternalAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInternalAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInternalAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInternalAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInternalAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiInternalAccountsIdMutationKey() {
  return ['api', '/api/internal_accounts/{id}', 'PATCH'] as const
}

export function getPatchApiInternalAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.internal_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiInternalAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.internal_accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiInternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiInternalAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInternalAccountsIdRequestClosureMutationKey() {
  return ['api', '/api/internal_accounts/{id}/request_closure', 'POST'] as const
}

export function getPostApiInternalAccountsIdRequestClosureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.internal_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInternalAccountsIdRequestClosureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .request_closure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInternalAccountsIdRequestClosure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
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
  const mutationDefaults = getPostApiInternalAccountsIdRequestClosureMutationOptions<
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

export function getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdMutationKey() {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/account_capabilities/{id}',
    'PATCH',
  ] as const
}

export function getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.internal_accounts>['account_capabilities']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .account_capabilities(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiInternalAccountsInternalAccountIdAccountCapabilitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['account_capabilities']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.internal_accounts>['account_capabilities']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.internal_accounts>['account_capabilities']
            >['patch']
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
    getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdMutationOptions<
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

export function getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports',
    params,
    keyArgs,
  ] as const
}

export function getApiInternalAccountsInternalAccountIdBalanceReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey>
  >({
    queryKey: getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .balance_reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInternalAccountsInternalAccountIdBalanceReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInternalAccountsInternalAccountIdBalanceReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInternalAccountsInternalAccountIdBalanceReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInternalAccountsInternalAccountIdBalanceReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiInternalAccountsInternalAccountIdBalanceReportsMutationKey() {
  return ['api', '/api/internal_accounts/{internal_account_id}/balance_reports', 'POST'] as const
}

export function getPostApiInternalAccountsInternalAccountIdBalanceReportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.internal_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInternalAccountsInternalAccountIdBalanceReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .balance_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInternalAccountsInternalAccountIdBalanceReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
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
  const mutationDefaults = getPostApiInternalAccountsInternalAccountIdBalanceReportsMutationOptions<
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

export function getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
) {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
    params,
    params2,
  ] as const
}

export function getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey>
  >({
    queryKey: getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .balance_reports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInternalAccountsInternalAccountIdBalanceReportsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInternalAccountsInternalAccountIdBalanceReportsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdMutationKey() {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
    'DELETE',
  ] as const
}

export function getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .internal_accounts(params)
        .balance_reports(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiInternalAccountsInternalAccountIdBalanceReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['balance_reports']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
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
    getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdMutationOptions<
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

export function getApiInvoicesQueryKey(options?: Parameters<typeof client.api.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoices', keyArgs] as const
}

export function getApiInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.api.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoicesQueryKey>
  >({
    queryKey: getApiInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvoicesMutationKey() {
  return ['api', '/api/invoices', 'POST'] as const
}

export function getPostApiInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoices.post>[0]
      options?: Parameters<typeof client.api.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoices.post>[0]
          options?: Parameters<typeof client.api.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvoicesIdQueryKey(params: Parameters<typeof client.api.invoices>[0]) {
  return ['api', '/api/invoices/{id}', params] as const
}

export function getApiInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoicesIdQueryKey>
  >({
    queryKey: getApiInvoicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiInvoicesIdMutationKey() {
  return ['api', '/api/invoices/{id}', 'PATCH'] as const
}

export function getPatchApiInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.invoices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.invoices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.invoices>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.invoices>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiInvoicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiInvoicesIdPaymentOrdersPaymentOrderIdMutationKey() {
  return ['api', '/api/invoices/{id}/payment_orders/{payment_order_id}', 'PUT'] as const
}

export function getPutApiInvoicesIdPaymentOrdersPaymentOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['payment_orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiInvoicesIdPaymentOrdersPaymentOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .invoices(params)
        .payment_orders(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiInvoicesIdPaymentOrdersPaymentOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['payment_orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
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
  const mutationDefaults = getPutApiInvoicesIdPaymentOrdersPaymentOrderIdMutationOptions<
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

export function getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey(
  params: Parameters<typeof client.api.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items', params, keyArgs] as const
}

export function getApiInvoicesInvoiceIdInvoiceLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey>
  >({
    queryKey: getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .invoices(params)
        .invoice_line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoicesInvoiceIdInvoiceLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInvoicesInvoiceIdInvoiceLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInvoicesInvoiceIdInvoiceLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInvoicesInvoiceIdInvoiceLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiInvoicesInvoiceIdInvoiceLineItemsMutationKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items', 'POST'] as const
}

export function getPostApiInvoicesInvoiceIdInvoiceLineItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoicesInvoiceIdInvoiceLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .invoices(params)
        .invoice_line_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoicesInvoiceIdInvoiceLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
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
  const mutationDefaults = getPostApiInvoicesInvoiceIdInvoiceLineItemsMutationOptions<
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

export function getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
) {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', params, params2] as const
}

export function getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey>
  >({
    queryKey: getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .invoices(params)
        .invoice_line_items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoicesInvoiceIdInvoiceLineItemsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInvoicesInvoiceIdInvoiceLineItemsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdMutationKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', 'DELETE'] as const
}

export function getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .invoices(params)
        .invoice_line_items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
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
  const mutationDefaults = getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdMutationOptions<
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

export function getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdMutationKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', 'PATCH'] as const
}

export function getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .invoices(params)
        .invoice_line_items(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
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
  const mutationDefaults = getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdMutationOptions<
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

export function getApiJournalEntriesQueryKey(
  options: Parameters<typeof client.api.journal_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_entries', keyArgs] as const
}

export function getApiJournalEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_entries.get>>['error'], null>,
>(options: Parameters<typeof client.api.journal_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.journal_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalEntriesQueryKey>
  >({
    queryKey: getApiJournalEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.journal_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.journal_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiJournalEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJournalEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.journal_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiJournalEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJournalEntriesIdQueryKey(
  params: Parameters<typeof client.api.journal_entries>[0],
) {
  return ['api', '/api/journal_entries/{id}', params] as const
}

export function getApiJournalEntriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_entries>[0],
  options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalEntriesIdQueryKey>
  >({
    queryKey: getApiJournalEntriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .journal_entries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_entries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJournalEntriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJournalEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_entries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJournalEntriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiJournalReportsQueryKey(
  options?: Parameters<typeof client.api.journal_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_reports', keyArgs] as const
}

export function getApiJournalReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_reports.get>>['error'], null>,
>(options?: Parameters<typeof client.api.journal_reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.journal_reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalReportsQueryKey>
  >({
    queryKey: getApiJournalReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.journal_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJournalReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJournalReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJournalReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJournalReportsIdQueryKey(
  params: Parameters<typeof client.api.journal_reports>[0],
) {
  return ['api', '/api/journal_reports/{id}', params] as const
}

export function getApiJournalReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalReportsIdQueryKey>
  >({
    queryKey: getApiJournalReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .journal_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJournalReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJournalReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJournalReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiJournalReportsIdMutationKey() {
  return ['api', '/api/journal_reports/{id}', 'PATCH'] as const
}

export function getPatchApiJournalReportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.journal_reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJournalReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.journal_reports(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJournalReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJournalReportsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiJournalSourcesQueryKey(
  options?: Parameters<typeof client.api.journal_sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_sources', keyArgs] as const
}

export function getApiJournalSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_sources.get>>['error'], null>,
>(options?: Parameters<typeof client.api.journal_sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.journal_sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalSourcesQueryKey>
  >({
    queryKey: getApiJournalSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.journal_sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalSources<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_sources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJournalSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJournalSources<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.journal_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.journal_sources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJournalSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJournalSourcesIdQueryKey(
  params: Parameters<typeof client.api.journal_sources>[0],
) {
  return ['api', '/api/journal_sources/{id}', params] as const
}

export function getApiJournalSourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_sources>[0],
  options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJournalSourcesIdQueryKey>
  >({
    queryKey: getApiJournalSourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .journal_sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJournalSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalSourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJournalSourcesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJournalSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJournalSourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJournalSourcesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLedgerAccountBalanceMonitorsQueryKey(
  options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_balance_monitors', keyArgs] as const
}

export function getApiLedgerAccountBalanceMonitorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountBalanceMonitorsQueryKey>
  >({
    queryKey: getApiLedgerAccountBalanceMonitorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_account_balance_monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountBalanceMonitors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountBalanceMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountBalanceMonitorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountBalanceMonitors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountBalanceMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountBalanceMonitorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLedgerAccountBalanceMonitorsMutationKey() {
  return ['api', '/api/ledger_account_balance_monitors', 'POST'] as const
}

export function getPostApiLedgerAccountBalanceMonitorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_account_balance_monitors.post>[0]
      options?: Parameters<typeof client.api.ledger_account_balance_monitors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerAccountBalanceMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_account_balance_monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerAccountBalanceMonitors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_account_balance_monitors.post>[0]
          options?: Parameters<typeof client.api.ledger_account_balance_monitors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerAccountBalanceMonitorsMutationOptions<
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

export function getApiLedgerAccountBalanceMonitorsIdQueryKey(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
) {
  return ['api', '/api/ledger_account_balance_monitors/{id}', params] as const
}

export function getApiLedgerAccountBalanceMonitorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountBalanceMonitorsIdQueryKey>
  >({
    queryKey: getApiLedgerAccountBalanceMonitorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_account_balance_monitors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountBalanceMonitorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountBalanceMonitorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountBalanceMonitorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountBalanceMonitorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountBalanceMonitorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountBalanceMonitorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLedgerAccountBalanceMonitorsIdMutationKey() {
  return ['api', '/api/ledger_account_balance_monitors/{id}', 'DELETE'] as const
}

export function getDeleteApiLedgerAccountBalanceMonitorsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_balance_monitors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgerAccountBalanceMonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_balance_monitors(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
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
  const mutationDefaults = getDeleteApiLedgerAccountBalanceMonitorsIdMutationOptions<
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

export function getPatchApiLedgerAccountBalanceMonitorsIdMutationKey() {
  return ['api', '/api/ledger_account_balance_monitors/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerAccountBalanceMonitorsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_balance_monitors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerAccountBalanceMonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_balance_monitors(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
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
  const mutationDefaults = getPatchApiLedgerAccountBalanceMonitorsIdMutationOptions<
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

export function getApiLedgerAccountCategoriesQueryKey(
  options?: Parameters<typeof client.api.ledger_account_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_categories', keyArgs] as const
}

export function getApiLedgerAccountCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.ledger_account_categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountCategoriesQueryKey>
  >({
    queryKey: getApiLedgerAccountCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_account_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgerAccountCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgerAccountCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLedgerAccountCategoriesMutationKey() {
  return ['api', '/api/ledger_account_categories', 'POST'] as const
}

export function getPostApiLedgerAccountCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_account_categories.post>[0]
      options?: Parameters<typeof client.api.ledger_account_categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerAccountCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_account_categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerAccountCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_account_categories.post>[0]
          options?: Parameters<typeof client.api.ledger_account_categories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerAccountCategoriesMutationOptions<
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

export function getApiLedgerAccountCategoriesIdQueryKey(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_categories/{id}', params, keyArgs] as const
}

export function getApiLedgerAccountCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountCategoriesIdQueryKey>
  >({
    queryKey: getApiLedgerAccountCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountCategoriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountCategoriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLedgerAccountCategoriesIdMutationKey() {
  return ['api', '/api/ledger_account_categories/{id}', 'DELETE'] as const
}

export function getDeleteApiLedgerAccountCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgerAccountCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLedgerAccountCategoriesIdMutationOptions<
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

export function getPatchApiLedgerAccountCategoriesIdMutationKey() {
  return ['api', '/api/ledger_account_categories/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerAccountCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerAccountCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgerAccountCategoriesIdMutationOptions<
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

export function getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
    'PUT',
  ] as const
}

export function getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .ledger_account_categories(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['put']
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
    getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationOptions<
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

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .ledger_account_categories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['delete']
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
    getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdMutationOptions<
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

export function getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
    'PUT',
  ] as const
}

export function getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .ledger_accounts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['put']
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
    getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationOptions<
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

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_categories(params)
        .ledger_accounts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['delete']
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
    getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdMutationOptions<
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

export function getApiLedgerAccountSettlementsQueryKey(
  options?: Parameters<typeof client.api.ledger_account_settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_settlements', keyArgs] as const
}

export function getApiLedgerAccountSettlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.ledger_account_settlements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountSettlementsQueryKey>
  >({
    queryKey: getApiLedgerAccountSettlementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_account_settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountSettlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountSettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountSettlementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountSettlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountSettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountSettlementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLedgerAccountSettlementsMutationKey() {
  return ['api', '/api/ledger_account_settlements', 'POST'] as const
}

export function getPostApiLedgerAccountSettlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_account_settlements.post>[0]
      options?: Parameters<typeof client.api.ledger_account_settlements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerAccountSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_account_settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerAccountSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_account_settlements.post>[0]
          options?: Parameters<typeof client.api.ledger_account_settlements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerAccountSettlementsMutationOptions<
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

export function getApiLedgerAccountSettlementsIdQueryKey(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
) {
  return ['api', '/api/ledger_account_settlements/{id}', params] as const
}

export function getApiLedgerAccountSettlementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountSettlementsIdQueryKey>
  >({
    queryKey: getApiLedgerAccountSettlementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_account_settlements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountSettlementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountSettlementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountSettlementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountSettlementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountSettlementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountSettlementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiLedgerAccountSettlementsIdMutationKey() {
  return ['api', '/api/ledger_account_settlements/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerAccountSettlementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_settlements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerAccountSettlementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_settlements(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerAccountSettlementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgerAccountSettlementsIdMutationOptions<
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

export function getDeleteApiLedgerAccountSettlementsIdLedgerEntriesMutationKey() {
  return ['api', '/api/ledger_account_settlements/{id}/ledger_entries', 'DELETE'] as const
}

export function getDeleteApiLedgerAccountSettlementsIdLedgerEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_settlements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgerAccountSettlementsIdLedgerEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_settlements(params)
        .ledger_entries.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountSettlementsIdLedgerEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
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
  const mutationDefaults = getDeleteApiLedgerAccountSettlementsIdLedgerEntriesMutationOptions<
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

export function getPatchApiLedgerAccountSettlementsIdLedgerEntriesMutationKey() {
  return ['api', '/api/ledger_account_settlements/{id}/ledger_entries', 'PATCH'] as const
}

export function getPatchApiLedgerAccountSettlementsIdLedgerEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_account_settlements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerAccountSettlementsIdLedgerEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_account_settlements(params)
        .ledger_entries.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerAccountSettlementsIdLedgerEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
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
  const mutationDefaults = getPatchApiLedgerAccountSettlementsIdLedgerEntriesMutationOptions<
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

export function getPostApiLedgerAccountStatementsMutationKey() {
  return ['api', '/api/ledger_account_statements', 'POST'] as const
}

export function getPostApiLedgerAccountStatementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_account_statements.post>[0]
      options?: Parameters<typeof client.api.ledger_account_statements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerAccountStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_account_statements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerAccountStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_account_statements.post>[0]
          options?: Parameters<typeof client.api.ledger_account_statements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerAccountStatementsMutationOptions<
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

export function getApiLedgerAccountStatementsIdQueryKey(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
) {
  return ['api', '/api/ledger_account_statements/{id}', params] as const
}

export function getApiLedgerAccountStatementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountStatementsIdQueryKey>
  >({
    queryKey: getApiLedgerAccountStatementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_account_statements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountStatementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountStatementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountStatementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountStatementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountStatementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountStatementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLedgerAccountsQueryKey(
  options?: Parameters<typeof client.api.ledger_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_accounts', keyArgs] as const
}

export function getApiLedgerAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ledger_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountsQueryKey>
  >({
    queryKey: getApiLedgerAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgerAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgerAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLedgerAccountsMutationKey() {
  return ['api', '/api/ledger_accounts', 'POST'] as const
}

export function getPostApiLedgerAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_accounts.post>[0]
      options?: Parameters<typeof client.api.ledger_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_accounts.post>[0]
          options?: Parameters<typeof client.api.ledger_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLedgerAccountsIdQueryKey(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_accounts/{id}', params, keyArgs] as const
}

export function getApiLedgerAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerAccountsIdQueryKey>
  >({
    queryKey: getApiLedgerAccountsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLedgerAccountsIdMutationKey() {
  return ['api', '/api/ledger_accounts/{id}', 'DELETE'] as const
}

export function getDeleteApiLedgerAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgerAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLedgerAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiLedgerAccountsIdMutationKey() {
  return ['api', '/api/ledger_accounts/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgerAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiLedgerEntriesQueryKey(
  options?: Parameters<typeof client.api.ledger_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_entries', keyArgs] as const
}

export function getApiLedgerEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_entries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ledger_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerEntriesQueryKey>
  >({
    queryKey: getApiLedgerEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgerEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgerEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgerEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLedgerEntriesIdQueryKey(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_entries/{id}', params, keyArgs] as const
}

export function getApiLedgerEntriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerEntriesIdQueryKey>
  >({
    queryKey: getApiLedgerEntriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_entries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgerEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgerEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgerEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiLedgerEntriesIdMutationKey() {
  return ['api', '/api/ledger_entries/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_entries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgerEntriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiLedgerTransactionVersionsQueryKey(
  options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transaction_versions', keyArgs] as const
}

export function getApiLedgerTransactionVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerTransactionVersionsQueryKey>
  >({
    queryKey: getApiLedgerTransactionVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_transaction_versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerTransactionVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerTransactionVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerTransactionVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerTransactionVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLedgerTransactionsQueryKey(
  options?: Parameters<typeof client.api.ledger_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions', keyArgs] as const
}

export function getApiLedgerTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ledger_transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerTransactionsQueryKey>
  >({
    queryKey: getApiLedgerTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledger_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgerTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgerTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgerTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLedgerTransactionsMutationKey() {
  return ['api', '/api/ledger_transactions', 'POST'] as const
}

export function getPostApiLedgerTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledger_transactions.post>[0]
      options?: Parameters<typeof client.api.ledger_transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ledger_transactions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledger_transactions.post>[0]
          options?: Parameters<typeof client.api.ledger_transactions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgerTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLedgerTransactionsIdQueryKey(
  params: Parameters<typeof client.api.ledger_transactions>[0],
) {
  return ['api', '/api/ledger_transactions/{id}', params] as const
}

export function getApiLedgerTransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerTransactionsIdQueryKey>
  >({
    queryKey: getApiLedgerTransactionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerTransactionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerTransactionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiLedgerTransactionsIdMutationKey() {
  return ['api', '/api/ledger_transactions/{id}', 'PATCH'] as const
}

export function getPatchApiLedgerTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgerTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledger_transactions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgerTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgerTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiLedgerTransactionsIdPartialPostMutationKey() {
  return ['api', '/api/ledger_transactions/{id}/partial_post', 'POST'] as const
}

export function getPostApiLedgerTransactionsIdPartialPostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerTransactionsIdPartialPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_transactions(params)
        .partial_post.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerTransactionsIdPartialPost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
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
  const mutationDefaults = getPostApiLedgerTransactionsIdPartialPostMutationOptions<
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

export function getPostApiLedgerTransactionsIdReversalMutationKey() {
  return ['api', '/api/ledger_transactions/{id}/reversal', 'POST'] as const
}

export function getPostApiLedgerTransactionsIdReversalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledger_transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgerTransactionsIdReversalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .ledger_transactions(params)
        .reversal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgerTransactionsIdReversal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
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
  const mutationDefaults = getPostApiLedgerTransactionsIdReversalMutationOptions<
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

export function getApiLedgerTransactionsIdVersionsQueryKey(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions/{id}/versions', params, keyArgs] as const
}

export function getApiLedgerTransactionsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgerTransactionsIdVersionsQueryKey>
  >({
    queryKey: getApiLedgerTransactionsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledger_transactions(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgerTransactionsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLedgerTransactionsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLedgerTransactionsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgerTransactionsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLedgerTransactionsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLedgersQueryKey(options?: Parameters<typeof client.api.ledgers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledgers', keyArgs] as const
}

export function getApiLedgersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ledgers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgersQueryKey>
  >({
    queryKey: getApiLedgersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ledgers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLedgersMutationKey() {
  return ['api', '/api/ledgers', 'POST'] as const
}

export function getPostApiLedgersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.ledgers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.ledgers.post>[0]
      options?: Parameters<typeof client.api.ledgers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLedgersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledgers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.ledgers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.ledgers.post>[0]
          options?: Parameters<typeof client.api.ledgers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLedgersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLedgersIdQueryKey(params: Parameters<typeof client.api.ledgers>[0]) {
  return ['api', '/api/ledgers/{id}', params] as const
}

export function getApiLedgersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLedgersIdQueryKey>
  >({
    queryKey: getApiLedgersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ledgers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLedgersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLedgersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLedgersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLedgersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLedgersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiLedgersIdMutationKey() {
  return ['api', '/api/ledgers/{id}', 'DELETE'] as const
}

export function getDeleteApiLedgersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLedgersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledgers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLedgersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLedgersIdMutationKey() {
  return ['api', '/api/ledgers/{id}', 'PATCH'] as const
}

export function getPatchApiLedgersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLedgersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ledgers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLedgersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLegalEntitiesQueryKey(
  options?: Parameters<typeof client.api.legal_entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/legal_entities', keyArgs] as const
}

export function getApiLegalEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.get>>['error'], null>,
>(options?: Parameters<typeof client.api.legal_entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLegalEntitiesQueryKey>
  >({
    queryKey: getApiLegalEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.legal_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLegalEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLegalEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLegalEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLegalEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.legal_entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLegalEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLegalEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLegalEntitiesMutationKey() {
  return ['api', '/api/legal_entities', 'POST'] as const
}

export function getPostApiLegalEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.legal_entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.legal_entities.post>[0]
      options?: Parameters<typeof client.api.legal_entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLegalEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.legal_entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.legal_entities.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.legal_entities.post>[0]
          options?: Parameters<typeof client.api.legal_entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLegalEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLegalEntitiesIdQueryKey(
  params: Parameters<typeof client.api.legal_entities>[0],
) {
  return ['api', '/api/legal_entities/{id}', params] as const
}

export function getApiLegalEntitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLegalEntitiesIdQueryKey>
  >({
    queryKey: getApiLegalEntitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .legal_entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLegalEntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLegalEntitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiLegalEntitiesIdMutationKey() {
  return ['api', '/api/legal_entities/{id}', 'PATCH'] as const
}

export function getPatchApiLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.legal_entities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLegalEntitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiLegalEntityAssociationsMutationKey() {
  return ['api', '/api/legal_entity_associations', 'POST'] as const
}

export function getPostApiLegalEntityAssociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.legal_entity_associations.post>[0]
      options?: Parameters<typeof client.api.legal_entity_associations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLegalEntityAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.legal_entity_associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLegalEntityAssociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.legal_entity_associations.post>[0]
          options?: Parameters<typeof client.api.legal_entity_associations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLegalEntityAssociationsMutationOptions<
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

export function getDeleteApiLegalEntityAssociationsIdMutationKey() {
  return ['api', '/api/legal_entity_associations/{id}', 'DELETE'] as const
}

export function getDeleteApiLegalEntityAssociationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.legal_entity_associations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLegalEntityAssociationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .legal_entity_associations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLegalEntityAssociationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.legal_entity_associations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLegalEntityAssociationsIdMutationOptions<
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

export function getApiPaymentActionsQueryKey(
  options?: Parameters<typeof client.api.payment_actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_actions', keyArgs] as const
}

export function getApiPaymentActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.payment_actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentActionsQueryKey>
  >({
    queryKey: getApiPaymentActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payment_actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_actions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_actions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPaymentActionsMutationKey() {
  return ['api', '/api/payment_actions', 'POST'] as const
}

export function getPostApiPaymentActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_actions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.payment_actions.post>[0]
      options?: Parameters<typeof client.api.payment_actions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_actions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.payment_actions.post>[0]
          options?: Parameters<typeof client.api.payment_actions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPaymentActionsIdQueryKey(
  params: Parameters<typeof client.api.payment_actions>[0],
) {
  return ['api', '/api/payment_actions/{id}', params] as const
}

export function getApiPaymentActionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentActionsIdQueryKey>
  >({
    queryKey: getApiPaymentActionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentActionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPaymentActionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentActionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentActionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiPaymentActionsIdMutationKey() {
  return ['api', '/api/payment_actions/{id}', 'PATCH'] as const
}

export function getPatchApiPaymentActionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.payment_actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPaymentActionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_actions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPaymentActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiPaymentActionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPaymentFlowsQueryKey(
  options?: Parameters<typeof client.api.payment_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_flows', keyArgs] as const
}

export function getApiPaymentFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.get>>['error'], null>,
>(options?: Parameters<typeof client.api.payment_flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentFlowsQueryKey>
  >({
    queryKey: getApiPaymentFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payment_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentFlows<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_flows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPaymentFlowsMutationKey() {
  return ['api', '/api/payment_flows', 'POST'] as const
}

export function getPostApiPaymentFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_flows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.payment_flows.post>[0]
      options?: Parameters<typeof client.api.payment_flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.payment_flows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.payment_flows.post>[0]
          options?: Parameters<typeof client.api.payment_flows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPaymentFlowsIdQueryKey(
  params: Parameters<typeof client.api.payment_flows>[0],
) {
  return ['api', '/api/payment_flows/{id}', params] as const
}

export function getApiPaymentFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentFlowsIdQueryKey>
  >({
    queryKey: getApiPaymentFlowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentFlowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentFlowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiPaymentFlowsIdMutationKey() {
  return ['api', '/api/payment_flows/{id}', 'PATCH'] as const
}

export function getPatchApiPaymentFlowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.payment_flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPaymentFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_flows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPaymentFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiPaymentFlowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPaymentOrdersQueryKey(
  options?: Parameters<typeof client.api.payment_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_orders', keyArgs] as const
}

export function getApiPaymentOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.api.payment_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentOrdersQueryKey>
  >({
    queryKey: getApiPaymentOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payment_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPaymentOrdersMutationKey() {
  return ['api', '/api/payment_orders', 'POST'] as const
}

export function getPostApiPaymentOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.payment_orders.post>[0]
      options?: Parameters<typeof client.api.payment_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_orders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.payment_orders.post>[0]
          options?: Parameters<typeof client.api.payment_orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPaymentOrdersCreateAsyncMutationKey() {
  return ['api', '/api/payment_orders/create_async', 'POST'] as const
}

export function getPostApiPaymentOrdersCreateAsyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.payment_orders.create_async.post>[0]
      options?: Parameters<typeof client.api.payment_orders.create_async.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentOrdersCreateAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_orders.create_async.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentOrdersCreateAsync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.payment_orders.create_async.post>[0]
          options?: Parameters<typeof client.api.payment_orders.create_async.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentOrdersCreateAsyncMutationOptions<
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

export function getApiPaymentOrdersIdQueryKey(
  params: Parameters<typeof client.api.payment_orders>[0],
) {
  return ['api', '/api/payment_orders/{id}', params] as const
}

export function getApiPaymentOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentOrdersIdQueryKey>
  >({
    queryKey: getApiPaymentOrdersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiPaymentOrdersIdMutationKey() {
  return ['api', '/api/payment_orders/{id}', 'PATCH'] as const
}

export function getPatchApiPaymentOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.payment_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPaymentOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPaymentOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiPaymentOrdersIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPaymentOrdersPaymentOrderIdReversalsQueryKey(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_orders/{payment_order_id}/reversals', params, keyArgs] as const
}

export function getApiPaymentOrdersPaymentOrderIdReversalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsQueryKey>
  >({
    queryKey: getApiPaymentOrdersPaymentOrderIdReversalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_orders(params)
        .reversals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentOrdersPaymentOrderIdReversals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPaymentOrdersPaymentOrderIdReversalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentOrdersPaymentOrderIdReversals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentOrdersPaymentOrderIdReversalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiPaymentOrdersPaymentOrderIdReversalsMutationKey() {
  return ['api', '/api/payment_orders/{payment_order_id}/reversals', 'POST'] as const
}

export function getPostApiPaymentOrdersPaymentOrderIdReversalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.payment_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentOrdersPaymentOrderIdReversalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.payment_orders(params).reversals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentOrdersPaymentOrderIdReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentOrdersPaymentOrderIdReversalsMutationOptions<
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

export function getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
) {
  return [
    'api',
    '/api/payment_orders/{payment_order_id}/reversals/{reversal_id}',
    params,
    params2,
  ] as const
}

export function getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey>
  >({
    queryKey: getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_orders(params)
        .reversals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentOrdersPaymentOrderIdReversalsReversalId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentOrdersPaymentOrderIdReversalsReversalId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPaymentReferencesQueryKey(
  options?: Parameters<typeof client.api.payment_references.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_references', keyArgs] as const
}

export function getApiPaymentReferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_references.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_references.get>>['error'], null>,
>(options?: Parameters<typeof client.api.payment_references.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment_references.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentReferencesQueryKey>
  >({
    queryKey: getApiPaymentReferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payment_references.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentReferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_references.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_references.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_references.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPaymentReferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentReferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment_references.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_references.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment_references.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPaymentReferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPaymentReferencesIdQueryKey(
  params: Parameters<typeof client.api.payment_references>[0],
) {
  return ['api', '/api/payment_references/{id}', params] as const
}

export function getApiPaymentReferencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_references>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentReferencesIdQueryKey>
  >({
    queryKey: getApiPaymentReferencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .payment_references(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentReferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_references>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentReferencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPaymentReferencesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPaymentReferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_references>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentReferencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPaymentReferencesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPingQueryKey() {
  return ['api', '/api/ping'] as const
}

export function getApiPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPingQueryKey>
  >({
    queryKey: getApiPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPing<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPing<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReturnsQueryKey(options?: Parameters<typeof client.api.returns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/returns', keyArgs] as const
}

export function getApiReturnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(options?: Parameters<typeof client.api.returns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReturnsQueryKey>
  >({
    queryKey: getApiReturnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.returns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReturns<
  TData = Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.returns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReturnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReturns<
  TData = Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.returns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReturnsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiReturnsMutationKey() {
  return ['api', '/api/returns', 'POST'] as const
}

export function getPostApiReturnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.returns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.returns.post>[0]
      options?: Parameters<typeof client.api.returns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.returns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.returns.post>[0]
          options?: Parameters<typeof client.api.returns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiReturnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReturnsIdQueryKey(params: Parameters<typeof client.api.returns>[0]) {
  return ['api', '/api/returns/{id}', params] as const
}

export function getApiReturnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.returns>[0],
  options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReturnsIdQueryKey>
  >({
    queryKey: getApiReturnsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .returns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReturnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.returns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReturnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReturnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReturnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.returns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReturnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReturnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiSimulationsCasesIdResolveMutationKey() {
  return ['api', '/api/simulations/cases/{id}/resolve', 'PATCH'] as const
}

export function getPatchApiSimulationsCasesIdResolveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.simulations.cases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSimulationsCasesIdResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.simulations
        .cases(params)
        .resolve.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSimulationsCasesIdResolve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.simulations.cases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.simulations.cases>['resolve']['patch']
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
  const mutationDefaults = getPatchApiSimulationsCasesIdResolveMutationOptions<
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

export function getPostApiSimulationsIncomingPaymentDetailsCreateAsyncMutationKey() {
  return ['api', '/api/simulations/incoming_payment_details/create_async', 'POST'] as const
}

export function getPostApiSimulationsIncomingPaymentDetailsCreateAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.simulations.incoming_payment_details.create_async.post>[0]
      options?: Parameters<
        typeof client.api.simulations.incoming_payment_details.create_async.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSimulationsIncomingPaymentDetailsCreateAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.api.simulations.incoming_payment_details.create_async.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSimulationsIncomingPaymentDetailsCreateAsync<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.api.simulations.incoming_payment_details.create_async.post
          >[0]
          options?: Parameters<
            typeof client.api.simulations.incoming_payment_details.create_async.post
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
  const mutationDefaults = getPostApiSimulationsIncomingPaymentDetailsCreateAsyncMutationOptions<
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

export function getPatchApiSimulationsLegalEntitiesIdUpdateStatusMutationKey() {
  return ['api', '/api/simulations/legal_entities/{id}/update_status', 'PATCH'] as const
}

export function getPatchApiSimulationsLegalEntitiesIdUpdateStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.simulations.legal_entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSimulationsLegalEntitiesIdUpdateStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.simulations
        .legal_entities(params)
        .update_status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSimulationsLegalEntitiesIdUpdateStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.simulations.legal_entities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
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
  const mutationDefaults = getPatchApiSimulationsLegalEntitiesIdUpdateStatusMutationOptions<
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

export function getApiTransactionLineItemsQueryKey(
  options?: Parameters<typeof client.api.transaction_line_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transaction_line_items', keyArgs] as const
}

export function getApiTransactionLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.transaction_line_items.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionLineItemsQueryKey>
  >({
    queryKey: getApiTransactionLineItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.transaction_line_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTransactionLineItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transaction_line_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTransactionLineItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTransactionLineItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transaction_line_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTransactionLineItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTransactionLineItemsMutationKey() {
  return ['api', '/api/transaction_line_items', 'POST'] as const
}

export function getPostApiTransactionLineItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.transaction_line_items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.transaction_line_items.post>[0]
      options?: Parameters<typeof client.api.transaction_line_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransactionLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.transaction_line_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransactionLineItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.transaction_line_items.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.transaction_line_items.post>[0]
          options?: Parameters<typeof client.api.transaction_line_items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTransactionLineItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransactionLineItemsIdQueryKey(
  params: Parameters<typeof client.api.transaction_line_items>[0],
) {
  return ['api', '/api/transaction_line_items/{id}', params] as const
}

export function getApiTransactionLineItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionLineItemsIdQueryKey>
  >({
    queryKey: getApiTransactionLineItemsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .transaction_line_items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTransactionLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTransactionLineItemsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTransactionLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTransactionLineItemsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiTransactionLineItemsIdMutationKey() {
  return ['api', '/api/transaction_line_items/{id}', 'DELETE'] as const
}

export function getDeleteApiTransactionLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.transaction_line_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransactionLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.transaction_line_items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransactionLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTransactionLineItemsIdMutationOptions<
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

export function getApiTransactionsQueryKey(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions', keyArgs] as const
}

export function getApiTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionsQueryKey>
  >({
    queryKey: getApiTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTransactionsMutationKey() {
  return ['api', '/api/transactions', 'POST'] as const
}

export function getPostApiTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.transactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.transactions.post>[0]
      options?: Parameters<typeof client.api.transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.transactions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.transactions.post>[0]
          options?: Parameters<typeof client.api.transactions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransactionsIdQueryKey(
  params: Parameters<typeof client.api.transactions>[0],
) {
  return ['api', '/api/transactions/{id}', params] as const
}

export function getApiTransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionsIdQueryKey>
  >({
    queryKey: getApiTransactionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTransactionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTransactionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiTransactionsIdMutationKey() {
  return ['api', '/api/transactions/{id}', 'DELETE'] as const
}

export function getDeleteApiTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.transactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiTransactionsIdMutationKey() {
  return ['api', '/api/transactions/{id}', 'PATCH'] as const
}

export function getPatchApiTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.transactions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.transactions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.transactions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.transactions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.transactions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTransactionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransactionsTransactionIdLineItemsQueryKey(
  params: Parameters<typeof client.api.transactions>[0],
) {
  return ['api', '/api/transactions/{transaction_id}/line_items', params] as const
}

export function getApiTransactionsTransactionIdLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionsTransactionIdLineItemsQueryKey>
  >({
    queryKey: getApiTransactionsTransactionIdLineItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .transactions(params)
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTransactionsTransactionIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsTransactionIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTransactionsTransactionIdLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTransactionsTransactionIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsTransactionIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTransactionsTransactionIdLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiValidationsRoutingNumbersQueryKey(
  options: Parameters<typeof client.api.validations.routing_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/validations/routing_numbers', keyArgs] as const
}

export function getApiValidationsRoutingNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.validations.routing_numbers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiValidationsRoutingNumbersQueryKey>
  >({
    queryKey: getApiValidationsRoutingNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.validations.routing_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiValidationsRoutingNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiValidationsRoutingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.validations.routing_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiValidationsRoutingNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiValidationsRoutingNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiValidationsRoutingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.validations.routing_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiValidationsRoutingNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiVirtualAccountSettingsQueryKey(
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/virtual_account_settings', keyArgs] as const
}

export function getApiVirtualAccountSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.virtual_account_settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualAccountSettingsQueryKey>
  >({
    queryKey: getApiVirtualAccountSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.virtual_account_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVirtualAccountSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_account_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiVirtualAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVirtualAccountSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_account_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiVirtualAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiVirtualAccountSettingsMutationKey() {
  return ['api', '/api/virtual_account_settings', 'POST'] as const
}

export function getPostApiVirtualAccountSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.virtual_account_settings.post>[0]
      options?: Parameters<typeof client.api.virtual_account_settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVirtualAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.virtual_account_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVirtualAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.virtual_account_settings.post>[0]
          options?: Parameters<typeof client.api.virtual_account_settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiVirtualAccountSettingsMutationOptions<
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

export function getApiVirtualAccountsQueryKey(
  options?: Parameters<typeof client.api.virtual_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/virtual_accounts', keyArgs] as const
}

export function getApiVirtualAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.virtual_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualAccountsQueryKey>
  >({
    queryKey: getApiVirtualAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.virtual_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVirtualAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiVirtualAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVirtualAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiVirtualAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiVirtualAccountsMutationKey() {
  return ['api', '/api/virtual_accounts', 'POST'] as const
}

export function getPostApiVirtualAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.virtual_accounts.post>[0]
      options?: Parameters<typeof client.api.virtual_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVirtualAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.virtual_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVirtualAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.virtual_accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.virtual_accounts.post>[0]
          options?: Parameters<typeof client.api.virtual_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiVirtualAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVirtualAccountsIdQueryKey(
  params: Parameters<typeof client.api.virtual_accounts>[0],
) {
  return ['api', '/api/virtual_accounts/{id}', params] as const
}

export function getApiVirtualAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiVirtualAccountsIdQueryKey>
  >({
    queryKey: getApiVirtualAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .virtual_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiVirtualAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiVirtualAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiVirtualAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVirtualAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiVirtualAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiVirtualAccountsIdMutationKey() {
  return ['api', '/api/virtual_accounts/{id}', 'DELETE'] as const
}

export function getDeleteApiVirtualAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.virtual_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiVirtualAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.virtual_accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiVirtualAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiVirtualAccountsIdMutationKey() {
  return ['api', '/api/virtual_accounts/{id}', 'PATCH'] as const
}

export function getPatchApiVirtualAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.virtual_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiVirtualAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.virtual_accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiVirtualAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiAccountsTypeAccountIdAccountDetailsQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiAccountsTypeAccountIdAccountDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsQueryKey>
  >({
    queryKey: getApiAccountsTypeAccountIdAccountDetailsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .account_details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountsTypeAccountIdAccountDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAccountsTypeAccountIdAccountDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAccountsTypeAccountIdAccountDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAccountsTypeAccountIdAccountDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiAccountsTypeAccountIdAccountDetailsMutationKey() {
  return ['api', '/api/{accounts_type}/{account_id}/account_details', 'POST'] as const
}

export function getPostApiAccountsTypeAccountIdAccountDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api>[0], params2: Parameters<ReturnType<typeof client.api>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAccountsTypeAccountIdAccountDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api(params)(params2).account_details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAccountsTypeAccountIdAccountDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api>>['account_details']['post']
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
  const mutationDefaults = getPostApiAccountsTypeAccountIdAccountDetailsMutationOptions<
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

export function getApiAccountsTypeAccountIdAccountDetailsIdQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiAccountsTypeAccountIdAccountDetailsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsIdQueryKey>
  >({
    queryKey: getApiAccountsTypeAccountIdAccountDetailsIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .account_details(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountsTypeAccountIdAccountDetailsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAccountsTypeAccountIdAccountDetailsIdQueryOptions<TData, TError>(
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

export function useSuspenseApiAccountsTypeAccountIdAccountDetailsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAccountsTypeAccountIdAccountDetailsIdQueryOptions<TData, TError>(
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

export function getDeleteApiAccountsTypeAccountIdAccountDetailsIdMutationKey() {
  return ['api', '/api/{accounts_type}/{account_id}/account_details/{id}', 'DELETE'] as const
}

export function getDeleteApiAccountsTypeAccountIdAccountDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAccountsTypeAccountIdAccountDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .api(params)(params2)
        .account_details(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAccountsTypeAccountIdAccountDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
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
  const mutationDefaults = getDeleteApiAccountsTypeAccountIdAccountDetailsIdMutationOptions<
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

export function getApiAccountsTypeAccountIdRoutingDetailsQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiAccountsTypeAccountIdRoutingDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsQueryKey>
  >({
    queryKey: getApiAccountsTypeAccountIdRoutingDetailsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .routing_details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountsTypeAccountIdRoutingDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAccountsTypeAccountIdRoutingDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAccountsTypeAccountIdRoutingDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAccountsTypeAccountIdRoutingDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiAccountsTypeAccountIdRoutingDetailsMutationKey() {
  return ['api', '/api/{accounts_type}/{account_id}/routing_details', 'POST'] as const
}

export function getPostApiAccountsTypeAccountIdRoutingDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api>[0], params2: Parameters<ReturnType<typeof client.api>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAccountsTypeAccountIdRoutingDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api(params)(params2).routing_details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAccountsTypeAccountIdRoutingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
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
  const mutationDefaults = getPostApiAccountsTypeAccountIdRoutingDetailsMutationOptions<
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

export function getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiAccountsTypeAccountIdRoutingDetailsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey>
  >({
    queryKey: getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .routing_details(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAccountsTypeAccountIdRoutingDetailsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAccountsTypeAccountIdRoutingDetailsIdQueryOptions<TData, TError>(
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

export function useSuspenseApiAccountsTypeAccountIdRoutingDetailsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAccountsTypeAccountIdRoutingDetailsIdQueryOptions<TData, TError>(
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

export function getDeleteApiAccountsTypeAccountIdRoutingDetailsIdMutationKey() {
  return ['api', '/api/{accounts_type}/{account_id}/routing_details/{id}', 'DELETE'] as const
}

export function getDeleteApiAccountsTypeAccountIdRoutingDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAccountsTypeAccountIdRoutingDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .api(params)(params2)
        .routing_details(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAccountsTypeAccountIdRoutingDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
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
  const mutationDefaults = getDeleteApiAccountsTypeAccountIdRoutingDetailsIdMutationOptions<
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

export function getApiDocumentableTypeDocumentableIdDocumentsQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsQueryKey>
  >({
    queryKey: getApiDocumentableTypeDocumentableIdDocumentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocumentableTypeDocumentableIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDocumentableTypeDocumentableIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiDocumentableTypeDocumentableIdDocumentsMutationKey() {
  return ['api', '/api/{documentable_type}/{documentable_id}/documents', 'POST'] as const
}

export function getPostApiDocumentableTypeDocumentableIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api>[0], params2: Parameters<ReturnType<typeof client.api>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDocumentableTypeDocumentableIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api(params)(params2).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDocumentableTypeDocumentableIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDocumentableTypeDocumentableIdDocumentsMutationOptions<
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

export function getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey>
  >({
    queryKey: getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .documents(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocumentableTypeDocumentableIdDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsIdQueryOptions<TData, TError>(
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

export function useSuspenseApiDocumentableTypeDocumentableIdDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsIdQueryOptions<TData, TError>(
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

export function getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}/download',
    params,
    params2,
    params3,
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey>
  >({
    queryKey: getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .documents(params3)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDocumentableTypeDocumentableIdDocumentsIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryOptions<TData, TError>(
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

export function useSuspenseApiDocumentableTypeDocumentableIdDocumentsIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryOptions<TData, TError>(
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

export function getApiItemizableTypeItemizableIdLineItemsQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiItemizableTypeItemizableIdLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsQueryKey>
  >({
    queryKey: getApiItemizableTypeItemizableIdLineItemsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiItemizableTypeItemizableIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiItemizableTypeItemizableIdLineItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiItemizableTypeItemizableIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiItemizableTypeItemizableIdLineItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiItemizableTypeItemizableIdLineItemsIdQueryKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
) {
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiItemizableTypeItemizableIdLineItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsIdQueryKey>
  >({
    queryKey: getApiItemizableTypeItemizableIdLineItemsIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)(params2)
        .line_items(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiItemizableTypeItemizableIdLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiItemizableTypeItemizableIdLineItemsIdQueryOptions<TData, TError>(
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

export function useSuspenseApiItemizableTypeItemizableIdLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiItemizableTypeItemizableIdLineItemsIdQueryOptions<TData, TError>(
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

export function getPatchApiItemizableTypeItemizableIdLineItemsIdMutationKey() {
  return ['api', '/api/{itemizable_type}/{itemizable_id}/line_items/{id}', 'PATCH'] as const
}

export function getPatchApiItemizableTypeItemizableIdLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiItemizableTypeItemizableIdLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .api(params)(params2)
        .line_items(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiItemizableTypeItemizableIdLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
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
  const mutationDefaults = getPatchApiItemizableTypeItemizableIdLineItemsIdMutationOptions<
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
