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

export function getApiKey() {
  return ['api'] as const
}

export function getApiAccountCollectionFlowsQueryKey(
  options?: Parameters<typeof client.api.account_collection_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/account_collection_flows', keyArgs] as const
}

export function getApiAccountCollectionFlowsQueryOptions(
  options?: Parameters<typeof client.api.account_collection_flows.get>[0],
) {
  return {
    queryKey: getApiAccountCollectionFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account_collection_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountCollectionFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account_collection_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountCollectionFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account_collection_flows.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.account_collection_flows>[0]>,
) {
  return ['api', '/api/account_collection_flows/{id}', toValue(params)] as const
}

export function getApiAccountCollectionFlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.account_collection_flows>[0]>,
  options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAccountCollectionFlowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .account_collection_flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.account_collection_flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountCollectionFlowsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiAccountCollectionFlowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .account_collection_flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.account_collection_flows>[0]>) {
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
      const { data, error } = await client.api
        .account_collection_flows(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.account_collection_flows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiBulkRequestsQueryOptions(
  options?: Parameters<typeof client.api.bulk_requests.get>[0],
) {
  return {
    queryKey: getApiBulkRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.bulk_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.bulk_requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.bulk_requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBulkRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.bulk_requests.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.bulk_requests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.bulk_requests.post>[0]
            options?: Parameters<typeof client.api.bulk_requests.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_requests>[0]>,
) {
  return ['api', '/api/bulk_requests/{id}', toValue(params)] as const
}

export function getApiBulkRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_requests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBulkRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .bulk_requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBulkRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .bulk_requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiBulkResultsQueryKey(
  options?: Parameters<typeof client.api.bulk_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk_results', keyArgs] as const
}

export function getApiBulkResultsQueryOptions(
  options?: Parameters<typeof client.api.bulk_results.get>[0],
) {
  return {
    queryKey: getApiBulkResultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.bulk_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBulkResults<
  TData = Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
          ReturnType<typeof getApiBulkResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bulk_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBulkResultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.bulk_results.get({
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

export function getApiBulkResultsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_results>[0]>,
) {
  return ['api', '/api/bulk_results/{id}', toValue(params)] as const
}

export function getApiBulkResultsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_results>[0]>,
  options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBulkResultsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .bulk_results(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.bulk_results>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkResultsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBulkResultsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .bulk_results(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCasesQueryKey(options?: Parameters<typeof client.api.cases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cases', keyArgs] as const
}

export function getApiCasesQueryOptions(options?: Parameters<typeof client.api.cases.get>[0]) {
  return {
    queryKey: getApiCasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.cases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCases<
  TData = Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.cases.get({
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

export function getApiCasesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cases>[0]>,
) {
  return ['api', '/api/cases/{id}', toValue(params)] as const
}

export function getApiCasesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cases>[0]>,
  options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCasesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .cases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCasesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCasesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .cases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiConnectionLegalEntitiesQueryKey(
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/connection_legal_entities', keyArgs] as const
}

export function getApiConnectionLegalEntitiesQueryOptions(
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0],
) {
  return {
    queryKey: getApiConnectionLegalEntitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.connection_legal_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConnectionLegalEntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connection_legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiConnectionLegalEntitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.connection_legal_entities.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.connection_legal_entities>[0]>,
) {
  return ['api', '/api/connection_legal_entities/{id}', toValue(params)] as const
}

export function getApiConnectionLegalEntitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.connection_legal_entities>[0]>,
  options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiConnectionLegalEntitiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .connection_legal_entities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.connection_legal_entities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConnectionLegalEntitiesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiConnectionLegalEntitiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .connection_legal_entities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.connection_legal_entities>[0]>) {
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
        .connection_legal_entities(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.connection_legal_entities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.connection_legal_entities>['patch']
            >[1]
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

export function getApiConnectionsQueryOptions(
  options?: Parameters<typeof client.api.connections.get>[0],
) {
  return {
    queryKey: getApiConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiConnections<
  TData = Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
          ReturnType<typeof getApiConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.connections.get({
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

export function getApiCounterpartiesQueryKey(
  options?: Parameters<typeof client.api.counterparties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/counterparties', keyArgs] as const
}

export function getApiCounterpartiesQueryOptions(
  options?: Parameters<typeof client.api.counterparties.get>[0],
) {
  return {
    queryKey: getApiCounterpartiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.counterparties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.counterparties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.counterparties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCounterpartiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.counterparties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCounterpartiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.counterparties.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
) {
  return ['api', '/api/counterparties/{id}', toValue(params)] as const
}

export function getApiCounterpartiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
  options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCounterpartiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .counterparties(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCounterpartiesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCounterpartiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .counterparties(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>) {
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
      const { data, error } = await client.api.counterparties(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>) {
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
      const { data, error } = await client.api.counterparties(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>) {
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
        .counterparties(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.counterparties>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiDocumentsQueryOptions(
  options?: Parameters<typeof client.api.documents.get>[0],
) {
  return {
    queryKey: getApiDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.documents.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.documents.post>[0]
            options?: Parameters<typeof client.api.documents.post>[1]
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

export function getApiDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
) {
  return ['api', '/api/documents/{id}', toValue(params)] as const
}

export function getApiDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDocumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDocumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDocumentsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
) {
  return ['api', '/api/documents/{id}/download', toValue(params)] as const
}

export function getApiDocumentsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDocumentsIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .documents(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiDocumentsIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .documents(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiEmbeddableFlowsQueryOptions(
  options?: Parameters<typeof client.api.embeddable_flows.get>[0],
) {
  return {
    queryKey: getApiEmbeddableFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.embeddable_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.embeddable_flows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEmbeddableFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddable_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEmbeddableFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.embeddable_flows.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.embeddable_flows>[0]>,
) {
  return ['api', '/api/embeddable_flows/{id}', toValue(params)] as const
}

export function getApiEmbeddableFlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.embeddable_flows>[0]>,
  options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEmbeddableFlowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .embeddable_flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.embeddable_flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEmbeddableFlowsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiEmbeddableFlowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .embeddable_flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.embeddable_flows>[0]>) {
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
      const { data, error } = await client.api
        .embeddable_flows(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.embeddable_flows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiEventsQueryOptions(options?: Parameters<typeof client.api.events.get>[0]) {
  return {
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
          ReturnType<typeof getApiEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.events.get({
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

export function getApiEventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.events>[0]>,
) {
  return ['api', '/api/events/{id}', toValue(params)] as const
}

export function getApiEventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.events>[0]>,
  options?: Parameters<ReturnType<typeof client.api.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEventsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEventsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiExpectedPaymentsQueryKey(
  options?: Parameters<typeof client.api.expected_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/expected_payments', keyArgs] as const
}

export function getApiExpectedPaymentsQueryOptions(
  options?: Parameters<typeof client.api.expected_payments.get>[0],
) {
  return {
    queryKey: getApiExpectedPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.expected_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.expected_payments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.expected_payments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExpectedPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.expected_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiExpectedPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.expected_payments.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>,
) {
  return ['api', '/api/expected_payments/{id}', toValue(params)] as const
}

export function getApiExpectedPaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiExpectedPaymentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .expected_payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExpectedPaymentsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiExpectedPaymentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .expected_payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>) {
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
      const { data, error } = await client.api
        .expected_payments(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>) {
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
      const { data, error } = await client.api
        .expected_payments(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.expected_payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiExternalAccountsQueryOptions(
  options?: Parameters<typeof client.api.external_accounts.get>[0],
) {
  return {
    queryKey: getApiExternalAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.external_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.external_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.external_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExternalAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.external_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiExternalAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.external_accounts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
) {
  return ['api', '/api/external_accounts/{id}', toValue(params)] as const
}

export function getApiExternalAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiExternalAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .external_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExternalAccountsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiExternalAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .external_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>) {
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
      const { data, error } = await client.api
        .external_accounts(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>) {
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
      const { data, error } = await client.api
        .external_accounts(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>) {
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
        .external_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>) {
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
      const { data, error } = await client.api
        .external_accounts(toValue(params))
        .verify.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.external_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.external_accounts>['verify']['post']
            >[1]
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

export function getApiForeignExchangeQuotesQueryOptions(
  options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0],
) {
  return {
    queryKey: getApiForeignExchangeQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.foreign_exchange_quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiForeignExchangeQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiForeignExchangeQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.foreign_exchange_quotes.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.foreign_exchange_quotes>[0]>,
) {
  return ['api', '/api/foreign_exchange_quotes/{id}', toValue(params)] as const
}

export function getApiForeignExchangeQuotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.foreign_exchange_quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiForeignExchangeQuotesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .foreign_exchange_quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.foreign_exchange_quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiForeignExchangeQuotesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiForeignExchangeQuotesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .foreign_exchange_quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiHoldsQueryKey(options?: Parameters<typeof client.api.holds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/holds', keyArgs] as const
}

export function getApiHoldsQueryOptions(options?: Parameters<typeof client.api.holds.get>[0]) {
  return {
    queryKey: getApiHoldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.holds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHolds<
  TData = Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
          ReturnType<typeof getApiHoldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.holds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHoldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.holds.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.holds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.holds.post>[0]
            options?: Parameters<typeof client.api.holds.post>[1]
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

export function getApiHoldsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.holds>[0]>,
) {
  return ['api', '/api/holds/{id}', toValue(params)] as const
}

export function getApiHoldsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.holds>[0]>,
  options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiHoldsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .holds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiHoldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.holds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiHoldsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHoldsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .holds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.holds>[0]>) {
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
      const { data, error } = await client.api.holds(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.holds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.identifications>[0]>,
) {
  return ['api', '/api/identifications/{id}', toValue(params)] as const
}

export function getApiIdentificationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.identifications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiIdentificationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .identifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.identifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIdentificationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiIdentificationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .identifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.identifications>[0]>) {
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
      const { data, error } = await client.api.identifications(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.identifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiIncomingPaymentDetailsQueryOptions(
  options?: Parameters<typeof client.api.incoming_payment_details.get>[0],
) {
  return {
    queryKey: getApiIncomingPaymentDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.incoming_payment_details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIncomingPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.incoming_payment_details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiIncomingPaymentDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.incoming_payment_details.get({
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

export function getApiIncomingPaymentDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.incoming_payment_details>[0]>,
) {
  return ['api', '/api/incoming_payment_details/{id}', toValue(params)] as const
}

export function getApiIncomingPaymentDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.incoming_payment_details>[0]>,
  options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiIncomingPaymentDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .incoming_payment_details(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.incoming_payment_details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIncomingPaymentDetailsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiIncomingPaymentDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .incoming_payment_details(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.incoming_payment_details>[0]>) {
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
      const { data, error } = await client.api
        .incoming_payment_details(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.incoming_payment_details>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiInternalAccountsQueryOptions(
  options?: Parameters<typeof client.api.internal_accounts.get>[0],
) {
  return {
    queryKey: getApiInternalAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.internal_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInternalAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.internal_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInternalAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.internal_accounts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
) {
  return ['api', '/api/internal_accounts/{id}', toValue(params)] as const
}

export function getApiInternalAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInternalAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .internal_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInternalAccountsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiInternalAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .internal_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>) {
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
      const { data, error } = await client.api
        .internal_accounts(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>) {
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
        .internal_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>[0]
  >,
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
        .internal_accounts(toValue(params))
        .account_capabilities(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiInternalAccountsInternalAccountIdBalanceReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .internal_accounts(toValue(params))
        .balance_reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiInternalAccountsInternalAccountIdBalanceReportsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .internal_accounts(toValue(params))
          .balance_reports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>) {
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
        .internal_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0]
  >,
) {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .internal_accounts(toValue(params))
        .balance_reports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.internal_accounts>['balance_reports']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.internal_accounts>['balance_reports']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiInternalAccountsInternalAccountIdBalanceReportsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .internal_accounts(toValue(params))
          .balance_reports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0]
  >,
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
        .internal_accounts(toValue(params))
        .balance_reports(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.internal_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['balance_reports']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['balance_reports']
              >['delete']
            >[1]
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

export function getApiInvoicesQueryOptions(
  options?: Parameters<typeof client.api.invoices.get>[0],
) {
  return {
    queryKey: getApiInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getApiInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.invoices.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.invoices.post>[0]
            options?: Parameters<typeof client.api.invoices.post>[1]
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

export function getApiInvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
) {
  return ['api', '/api/invoices/{id}', toValue(params)] as const
}

export function getApiInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInvoicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiInvoicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>) {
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
      const { data, error } = await client.api.invoices(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['payment_orders']>[0]
  >,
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
        .invoices(toValue(params))
        .payment_orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['payment_orders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items', toValue(params), keyArgs] as const
}

export function getApiInvoicesInvoiceIdInvoiceLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .invoices(toValue(params))
        .invoice_line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiInvoicesInvoiceIdInvoiceLineItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .invoices(toValue(params))
          .invoice_line_items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>) {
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
        .invoices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
) {
  return [
    'api',
    '/api/invoices/{invoice_id}/invoice_line_items/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .invoices(toValue(params))
        .invoice_line_items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiInvoicesInvoiceIdInvoiceLineItemsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .invoices(toValue(params))
          .invoice_line_items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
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
        .invoices(toValue(params))
        .invoice_line_items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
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
        .invoices(toValue(params))
        .invoice_line_items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.invoices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiJournalEntriesQueryOptions(
  options: Parameters<typeof client.api.journal_entries.get>[0],
) {
  return {
    queryKey: getApiJournalEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.journal_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.journal_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.journal_entries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.journal_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJournalEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.journal_entries.get({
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

export function getApiJournalEntriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_entries>[0]>,
) {
  return ['api', '/api/journal_entries/{id}', toValue(params)] as const
}

export function getApiJournalEntriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJournalEntriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .journal_entries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_entries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalEntriesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiJournalEntriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .journal_entries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiJournalReportsQueryOptions(
  options?: Parameters<typeof client.api.journal_reports.get>[0],
) {
  return {
    queryKey: getApiJournalReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.journal_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.journal_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.journal_reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJournalReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.journal_reports.get({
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

export function getApiJournalReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_reports>[0]>,
) {
  return ['api', '/api/journal_reports/{id}', toValue(params)] as const
}

export function getApiJournalReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJournalReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .journal_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalReportsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiJournalReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .journal_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.journal_reports>[0]>) {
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
      const { data, error } = await client.api.journal_reports(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiJournalSourcesQueryOptions(
  options?: Parameters<typeof client.api.journal_sources.get>[0],
) {
  return {
    queryKey: getApiJournalSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.journal_sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.journal_sources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.journal_sources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.journal_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJournalSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.journal_sources.get({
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

export function getApiJournalSourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_sources>[0]>,
) {
  return ['api', '/api/journal_sources/{id}', toValue(params)] as const
}

export function getApiJournalSourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_sources>[0]>,
  options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJournalSourcesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .journal_sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.journal_sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJournalSourcesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiJournalSourcesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .journal_sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiLedgerAccountBalanceMonitorsQueryOptions(
  options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0],
) {
  return {
    queryKey: getApiLedgerAccountBalanceMonitorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_account_balance_monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountBalanceMonitorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiLedgerAccountBalanceMonitorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_account_balance_monitors.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>,
) {
  return ['api', '/api/ledger_account_balance_monitors/{id}', toValue(params)] as const
}

export function getApiLedgerAccountBalanceMonitorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerAccountBalanceMonitorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_account_balance_monitors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountBalanceMonitorsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerAccountBalanceMonitorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_account_balance_monitors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>) {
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
        .ledger_account_balance_monitors(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>) {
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
        .ledger_account_balance_monitors(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_balance_monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLedgerAccountCategoriesQueryOptions(
  options?: Parameters<typeof client.api.ledger_account_categories.get>[0],
) {
  return {
    queryKey: getApiLedgerAccountCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_account_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_account_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLedgerAccountCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_account_categories.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_categories/{id}', toValue(params), keyArgs] as const
}

export function getApiLedgerAccountCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerAccountCategoriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_account_categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerAccountCategoriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_account_categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>) {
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
        .ledger_account_categories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_categories>['delete']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>) {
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
        .ledger_account_categories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_categories>['patch']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
    >[0]
  >,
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
        .ledger_account_categories(toValue(params))
        .ledger_account_categories(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.api.ledger_account_categories
                  >['ledger_account_categories']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
    >[0]
  >,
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
        .ledger_account_categories(toValue(params))
        .ledger_account_categories(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.api.ledger_account_categories
                  >['ledger_account_categories']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']>[0]
  >,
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
        .ledger_account_categories(toValue(params))
        .ledger_accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']>[0]
  >,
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
        .ledger_account_categories(toValue(params))
        .ledger_accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_categories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLedgerAccountSettlementsQueryOptions(
  options?: Parameters<typeof client.api.ledger_account_settlements.get>[0],
) {
  return {
    queryKey: getApiLedgerAccountSettlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_account_settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountSettlementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiLedgerAccountSettlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_account_settlements.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
) {
  return ['api', '/api/ledger_account_settlements/{id}', toValue(params)] as const
}

export function getApiLedgerAccountSettlementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerAccountSettlementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_account_settlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountSettlementsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerAccountSettlementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_account_settlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>) {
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
        .ledger_account_settlements(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_settlements>['patch']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>) {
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
        .ledger_account_settlements(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>) {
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
        .ledger_account_settlements(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_settlements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_statements>[0]>,
) {
  return ['api', '/api/ledger_account_statements/{id}', toValue(params)] as const
}

export function getApiLedgerAccountStatementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_statements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerAccountStatementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_account_statements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_account_statements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountStatementsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerAccountStatementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_account_statements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiLedgerAccountsQueryOptions(
  options?: Parameters<typeof client.api.ledger_accounts.get>[0],
) {
  return {
    queryKey: getApiLedgerAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLedgerAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_accounts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_accounts/{id}', toValue(params), keyArgs] as const
}

export function getApiLedgerAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerAccountsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerAccountsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerAccountsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>) {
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
      const { data, error } = await client.api
        .ledger_accounts(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>) {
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
      const { data, error } = await client.api.ledger_accounts(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLedgerEntriesQueryOptions(
  options?: Parameters<typeof client.api.ledger_entries.get>[0],
) {
  return {
    queryKey: getApiLedgerEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_entries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLedgerEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_entries.get({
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

export function getApiLedgerEntriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_entries/{id}', toValue(params), keyArgs] as const
}

export function getApiLedgerEntriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerEntriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_entries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_entries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerEntriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLedgerEntriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_entries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_entries>[0]>) {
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
      const { data, error } = await client.api.ledger_entries(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_entries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLedgerTransactionVersionsQueryOptions(
  options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0],
) {
  return {
    queryKey: getApiLedgerTransactionVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_transaction_versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerTransactionVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiLedgerTransactionVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_transaction_versions.get({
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

export function getApiLedgerTransactionsQueryKey(
  options?: Parameters<typeof client.api.ledger_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions', keyArgs] as const
}

export function getApiLedgerTransactionsQueryOptions(
  options?: Parameters<typeof client.api.ledger_transactions.get>[0],
) {
  return {
    queryKey: getApiLedgerTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledger_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledger_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLedgerTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledger_transactions.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
) {
  return ['api', '/api/ledger_transactions/{id}', toValue(params)] as const
}

export function getApiLedgerTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerTransactionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerTransactionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>) {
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
      const { data, error } = await client.api
        .ledger_transactions(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>) {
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
        .ledger_transactions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>) {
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
        .ledger_transactions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions/{id}/versions', toValue(params), keyArgs] as const
}

export function getApiLedgerTransactionsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgerTransactionsIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledger_transactions(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledger_transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgerTransactionsIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLedgerTransactionsIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledger_transactions(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLedgersQueryKey(options?: Parameters<typeof client.api.ledgers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledgers', keyArgs] as const
}

export function getApiLedgersQueryOptions(options?: Parameters<typeof client.api.ledgers.get>[0]) {
  return {
    queryKey: getApiLedgersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ledgers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLedgersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLedgersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ledgers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.ledgers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.ledgers.post>[0]
            options?: Parameters<typeof client.api.ledgers.post>[1]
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

export function getApiLedgersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>,
) {
  return ['api', '/api/ledgers/{id}', toValue(params)] as const
}

export function getApiLedgersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLedgersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ledgers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLedgersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLedgersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ledgers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>) {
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
      const { data, error } = await client.api.ledgers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>) {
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
      const { data, error } = await client.api.ledgers(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiLegalEntitiesQueryOptions(
  options?: Parameters<typeof client.api.legal_entities.get>[0],
) {
  return {
    queryKey: getApiLegalEntitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.legal_entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.legal_entities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.legal_entities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLegalEntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.legal_entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLegalEntitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.legal_entities.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entities>[0]>,
) {
  return ['api', '/api/legal_entities/{id}', toValue(params)] as const
}

export function getApiLegalEntitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entities>[0]>,
  options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLegalEntitiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .legal_entities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLegalEntitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLegalEntitiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .legal_entities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entities>[0]>) {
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
      const { data, error } = await client.api.legal_entities(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entity_associations>[0]>) {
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
        .legal_entity_associations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.legal_entity_associations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.legal_entity_associations>['delete']
            >[1]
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

export function getApiPaymentActionsQueryOptions(
  options?: Parameters<typeof client.api.payment_actions.get>[0],
) {
  return {
    queryKey: getApiPaymentActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.payment_actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.payment_actions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.payment_actions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPaymentActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.payment_actions.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_actions>[0]>,
) {
  return ['api', '/api/payment_actions/{id}', toValue(params)] as const
}

export function getApiPaymentActionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_actions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentActionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_actions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_actions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentActionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPaymentActionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_actions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.payment_actions>[0]>) {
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
      const { data, error } = await client.api.payment_actions(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiPaymentFlowsQueryOptions(
  options?: Parameters<typeof client.api.payment_flows.get>[0],
) {
  return {
    queryKey: getApiPaymentFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.payment_flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.payment_flows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.payment_flows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPaymentFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.payment_flows.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.payment_flows.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.payment_flows.post>[0]
            options?: Parameters<typeof client.api.payment_flows.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_flows>[0]>,
) {
  return ['api', '/api/payment_flows/{id}', toValue(params)] as const
}

export function getApiPaymentFlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_flows>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentFlowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentFlowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPaymentFlowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.payment_flows>[0]>) {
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
      const { data, error } = await client.api.payment_flows(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_flows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiPaymentOrdersQueryOptions(
  options?: Parameters<typeof client.api.payment_orders.get>[0],
) {
  return {
    queryKey: getApiPaymentOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.payment_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.payment_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.payment_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPaymentOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.payment_orders.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
) {
  return ['api', '/api/payment_orders/{id}', toValue(params)] as const
}

export function getApiPaymentOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentOrdersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPaymentOrdersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>) {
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
      const { data, error } = await client.api.payment_orders(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/payment_orders/{payment_order_id}/reversals',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPaymentOrdersPaymentOrderIdReversalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentOrdersPaymentOrderIdReversalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_orders(toValue(params))
        .reversals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiPaymentOrdersPaymentOrderIdReversalsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_orders(toValue(params))
          .reversals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>) {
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
      const { data, error } = await client.api
        .payment_orders(toValue(params))
        .reversals.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.payment_orders>['reversals']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0]
  >,
) {
  return [
    'api',
    '/api/payment_orders/{payment_order_id}/reversals/{reversal_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_orders(toValue(params))
        .reversals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiPaymentOrdersPaymentOrderIdReversalsReversalIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_orders(toValue(params))
          .reversals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiPaymentReferencesQueryOptions(
  options?: Parameters<typeof client.api.payment_references.get>[0],
) {
  return {
    queryKey: getApiPaymentReferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.payment_references.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.payment_references.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.payment_references.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentReferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.payment_references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPaymentReferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.payment_references.get({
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

export function getApiPaymentReferencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_references>[0]>,
) {
  return ['api', '/api/payment_references/{id}', toValue(params)] as const
}

export function getApiPaymentReferencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_references>[0]>,
  options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPaymentReferencesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .payment_references(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.payment_references>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPaymentReferencesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPaymentReferencesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .payment_references(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPingQueryKey() {
  return ['api', '/api/ping'] as const
}

export function getApiPingQueryOptions(options?: Parameters<typeof client.api.ping.get>[0]) {
  return {
    queryKey: getApiPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPing<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ping.get({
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

export function getApiReturnsQueryKey(options?: Parameters<typeof client.api.returns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/returns', keyArgs] as const
}

export function getApiReturnsQueryOptions(options?: Parameters<typeof client.api.returns.get>[0]) {
  return {
    queryKey: getApiReturnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.returns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiReturns<
  TData = Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
          ReturnType<typeof getApiReturnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.returns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiReturnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.returns.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.returns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.returns.post>[0]
            options?: Parameters<typeof client.api.returns.post>[1]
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

export function getApiReturnsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.returns>[0]>,
) {
  return ['api', '/api/returns/{id}', toValue(params)] as const
}

export function getApiReturnsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.returns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiReturnsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .returns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.returns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReturnsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiReturnsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .returns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.simulations.cases>[0]>) {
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
        .cases(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.simulations.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>
            >,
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.simulations.legal_entities>[0]>) {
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
        .legal_entities(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.simulations.legal_entities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiTransactionLineItemsQueryOptions(
  options?: Parameters<typeof client.api.transaction_line_items.get>[0],
) {
  return {
    queryKey: getApiTransactionLineItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.transaction_line_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransactionLineItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transaction_line_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransactionLineItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.transaction_line_items.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transaction_line_items>[0]>,
) {
  return ['api', '/api/transaction_line_items/{id}', toValue(params)] as const
}

export function getApiTransactionLineItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transaction_line_items>[0]>,
  options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransactionLineItemsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .transaction_line_items(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transaction_line_items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransactionLineItemsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiTransactionLineItemsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .transaction_line_items(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.transaction_line_items>[0]>) {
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
      const { data, error } = await client.api
        .transaction_line_items(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transaction_line_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiTransactionsQueryOptions(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  return {
    queryKey: getApiTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.transactions.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.transactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.transactions.post>[0]
            options?: Parameters<typeof client.api.transactions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
) {
  return ['api', '/api/transactions/{id}', toValue(params)] as const
}

export function getApiTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransactionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransactionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>) {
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
      const { data, error } = await client.api.transactions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>) {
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
      const { data, error } = await client.api.transactions(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
) {
  return ['api', '/api/transactions/{transaction_id}/line_items', toValue(params)] as const
}

export function getApiTransactionsTransactionIdLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransactionsTransactionIdLineItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .transactions(toValue(params))
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransactionsTransactionIdLineItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiTransactionsTransactionIdLineItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .transactions(toValue(params))
          .line_items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiValidationsRoutingNumbersQueryOptions(
  options: Parameters<typeof client.api.validations.routing_numbers.get>[0],
) {
  return {
    queryKey: getApiValidationsRoutingNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.validations.routing_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiValidationsRoutingNumbersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiValidationsRoutingNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.validations.routing_numbers.get({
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

export function getApiVirtualAccountSettingsQueryKey(
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/virtual_account_settings', keyArgs] as const
}

export function getApiVirtualAccountSettingsQueryOptions(
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0],
) {
  return {
    queryKey: getApiVirtualAccountSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.virtual_account_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualAccountSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_account_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualAccountSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.virtual_account_settings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiVirtualAccountsQueryOptions(
  options?: Parameters<typeof client.api.virtual_accounts.get>[0],
) {
  return {
    queryKey: getApiVirtualAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.virtual_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.virtual_accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.virtual_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVirtualAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.virtual_accounts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>,
) {
  return ['api', '/api/virtual_accounts/{id}', toValue(params)] as const
}

export function getApiVirtualAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiVirtualAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .virtual_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVirtualAccountsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiVirtualAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .virtual_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>) {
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
      const { data, error } = await client.api
        .virtual_accounts(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>) {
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
      const { data, error } = await client.api
        .virtual_accounts(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.virtual_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiAccountsTypeAccountIdAccountDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiAccountsTypeAccountIdAccountDetailsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .account_details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiAccountsTypeAccountIdAccountDetailsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .account_details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
) {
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
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .account_details.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api>>['account_details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api>>['account_details']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0]
  >,
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiAccountsTypeAccountIdAccountDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiAccountsTypeAccountIdAccountDetailsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .account_details(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountsTypeAccountIdAccountDetailsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiAccountsTypeAccountIdAccountDetailsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .account_details(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0]
  >,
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
        .api(toValue(params))(toValue(params2))
        .account_details(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiAccountsTypeAccountIdRoutingDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiAccountsTypeAccountIdRoutingDetailsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .routing_details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiAccountsTypeAccountIdRoutingDetailsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .routing_details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
) {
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
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .routing_details.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0]
  >,
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiAccountsTypeAccountIdRoutingDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .routing_details(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiAccountsTypeAccountIdRoutingDetailsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .routing_details(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0]
  >,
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
        .api(toValue(params))(toValue(params2))
        .routing_details(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiDocumentableTypeDocumentableIdDocumentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiDocumentableTypeDocumentableIdDocumentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
) {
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
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .documents.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .documents(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiDocumentableTypeDocumentableIdDocumentsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .documents(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}/download',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .documents(toValue(params3))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api>>['documents']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api>>['documents']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiDocumentableTypeDocumentableIdDocumentsIdDownloadQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .documents(toValue(params3))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiItemizableTypeItemizableIdLineItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiItemizableTypeItemizableIdLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiItemizableTypeItemizableIdLineItemsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiItemizableTypeItemizableIdLineItemsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .line_items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiItemizableTypeItemizableIdLineItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0]>,
) {
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiItemizableTypeItemizableIdLineItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiItemizableTypeItemizableIdLineItemsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))(toValue(params2))
        .line_items(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiItemizableTypeItemizableIdLineItemsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiItemizableTypeItemizableIdLineItemsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))(toValue(params2))
          .line_items(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0]>,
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
        .api(toValue(params))(toValue(params2))
        .line_items(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
              >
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
        { mutationFn?: unknown }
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
