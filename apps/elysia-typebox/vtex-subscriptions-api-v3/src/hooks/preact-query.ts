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

export function getApiRnsPubCyclesQueryKey(
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pub/cycles', keyArgs] as const
}

export function getApiRnsPubCyclesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>['error'], null>,
>(options: Parameters<typeof client.api.rns.pub.cycles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPubCyclesQueryKey>
  >({
    queryKey: getApiRnsPubCyclesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pub.cycles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPubCycles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubCyclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.cycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsPubCyclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsPubCycles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubCyclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.cycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsPubCyclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRnsPubCyclesCycleIdQueryKey(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
) {
  return ['api', '/api/rns/pub/cycles/{cycleId}', params] as const
}

export function getApiRnsPubCyclesCycleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPubCyclesCycleIdQueryKey>
  >({
    queryKey: getApiRnsPubCyclesCycleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pub
        .cycles(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPubCyclesCycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubCyclesCycleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiRnsPubCyclesCycleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRnsPubCyclesCycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubCyclesCycleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiRnsPubCyclesCycleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiRnsPubCyclesCycleIdRetryMutationKey() {
  return ['api', '/api/rns/pub/cycles/{cycleId}/retry', 'POST'] as const
}

export function getPostApiRnsPubCyclesCycleIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rns.pub.cycles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPubCyclesCycleIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub.cycles(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPubCyclesCycleIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRnsPubCyclesCycleIdRetryMutationOptions<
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

export function getApiRnsPubSubscriptionsQueryKey(
  options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pub/subscriptions', keyArgs] as const
}

export function getApiRnsPubSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>['error'], null>,
>(options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPubSubscriptionsQueryKey>
  >({
    queryKey: getApiRnsPubSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pub.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPubSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsPubSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsPubSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsPubSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiRnsPubSubscriptionsMutationKey() {
  return ['api', '/api/rns/pub/subscriptions', 'POST'] as const
}

export function getPostApiRnsPubSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rns.pub.subscriptions.post>[0]
      options: Parameters<typeof client.api.rns.pub.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPubSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPubSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rns.pub.subscriptions.post>[0]
          options: Parameters<typeof client.api.rns.pub.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRnsPubSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiRnsPubSubscriptionsSimulateMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/simulate', 'POST'] as const
}

export function getPostApiRnsPubSubscriptionsSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[0]
      options: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPubSubscriptionsSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub.subscriptions.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPubSubscriptionsSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[0]
          options: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRnsPubSubscriptionsSimulateMutationOptions<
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

export function getApiRnsPubSubscriptionsIdQueryKey(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
) {
  return ['api', '/api/rns/pub/subscriptions/{id}', params] as const
}

export function getApiRnsPubSubscriptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPubSubscriptionsIdQueryKey>
  >({
    queryKey: getApiRnsPubSubscriptionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPubSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiRnsPubSubscriptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRnsPubSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiRnsPubSubscriptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiRnsPubSubscriptionsIdMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}', 'PATCH'] as const
}

export function getPatchApiRnsPubSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rns.pub.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiRnsPubSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiRnsPubSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[0]
          options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiRnsPubSubscriptionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRnsPubSubscriptionsIdItemsMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items', 'POST'] as const
}

export function getPostApiRnsPubSubscriptionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rns.pub.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPubSubscriptionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPubSubscriptionsIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']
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
  const mutationDefaults = getPostApiRnsPubSubscriptionsIdItemsMutationOptions<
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

export function getDeleteApiRnsPubSubscriptionsIdItemsItemIdMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items/{itemId}', 'DELETE'] as const
}

export function getDeleteApiRnsPubSubscriptionsIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRnsPubSubscriptionsIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        .items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiRnsPubSubscriptionsIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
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
  const mutationDefaults = getDeleteApiRnsPubSubscriptionsIdItemsItemIdMutationOptions<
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

export function getPatchApiRnsPubSubscriptionsIdItemsItemIdMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items/{itemId}', 'PATCH'] as const
}

export function getPatchApiRnsPubSubscriptionsIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiRnsPubSubscriptionsIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        .items(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiRnsPubSubscriptionsIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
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
  const mutationDefaults = getPatchApiRnsPubSubscriptionsIdItemsItemIdMutationOptions<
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

export function getPostApiRnsPubSubscriptionsIdSimulateMutationKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/simulate', 'POST'] as const
}

export function getPostApiRnsPubSubscriptionsIdSimulateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rns.pub.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPubSubscriptionsIdSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        .simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPubSubscriptionsIdSimulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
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
  const mutationDefaults = getPostApiRnsPubSubscriptionsIdSimulateMutationOptions<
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

export function getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
) {
  return [
    'api',
    '/api/rns/pub/subscriptions/{subscriptionId}/conversation-message',
    params,
  ] as const
}

export function getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: Parameters<
    ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey>
  >({
    queryKey: getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(params)
        ['conversation-message'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPubSubscriptionsSubscriptionIdConversationMessage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRnsPubSubscriptionsSubscriptionIdConversationMessage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRnsPvtPlansQueryKey(
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pvt/plans', keyArgs] as const
}

export function getApiRnsPvtPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>['error'], null>,
>(options: Parameters<typeof client.api.rns.pvt.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPvtPlansQueryKey>
  >({
    queryKey: getApiRnsPvtPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pvt.plans.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPvtPlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsPvtPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsPvtPlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsPvtPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRnsPvtPlansIdQueryKey(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
) {
  return ['api', '/api/rns/pvt/plans/{id}', params] as const
}

export function getApiRnsPvtPlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
  options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPvtPlansIdQueryKey>
  >({
    queryKey: getApiRnsPvtPlansIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pvt
        .plans(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPvtPlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtPlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsPvtPlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsPvtPlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtPlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsPvtPlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRnsPvtReportsQueryKey() {
  return ['api', '/api/rns/pvt/reports'] as const
}

export function getApiRnsPvtReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>['error'], null>,
>(options: Parameters<typeof client.api.rns.pvt.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPvtReportsQueryKey>
  >({
    queryKey: getApiRnsPvtReportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pvt.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPvtReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsPvtReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsPvtReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsPvtReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiRnsPvtReportsReportNameDocumentsMutationKey() {
  return ['api', '/api/rns/pvt/reports/{reportName}/documents', 'POST'] as const
}

export function getPostApiRnsPvtReportsReportNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.rns.pvt.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsPvtReportsReportNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.pvt.reports(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsPvtReportsReportNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRnsPvtReportsReportNameDocumentsMutationOptions<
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

export function getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
) {
  return [
    'api',
    '/api/rns/pvt/reports/{reportName}/documents/{documentId}',
    params,
    params2,
  ] as const
}

export function getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey>
  >({
    queryKey: getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.pvt
        .reports(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsPvtReportsReportNameDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRnsPvtReportsReportNameDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRnsSettingsQueryKey() {
  return ['api', '/api/rns/settings'] as const
}

export function getApiRnsSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(options: Parameters<typeof client.api.rns.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRnsSettingsQueryKey>
  >({
    queryKey: getApiRnsSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rns.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRnsSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiRnsSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRnsSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRnsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiRnsSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiRnsSettingsMutationKey() {
  return ['api', '/api/rns/settings', 'POST'] as const
}

export function getPostApiRnsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.rns.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.rns.settings.post>[0]
      options: Parameters<typeof client.api.rns.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRnsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rns.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRnsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.rns.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.rns.settings.post>[0]
          options: Parameters<typeof client.api.rns.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRnsSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
