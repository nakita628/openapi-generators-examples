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

export function getApiRnsPubCyclesQueryKey(
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pub/cycles', keyArgs] as const
}

export function getApiRnsPubCyclesQueryOptions(
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0],
) {
  return {
    queryKey: getApiRnsPubCyclesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pub.cycles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPubCyclesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.cycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnsPubCyclesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pub.cycles.get({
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

export function getApiRnsPubCyclesCycleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.cycles>[0]>,
) {
  return ['api', '/api/rns/pub/cycles/{cycleId}', toValue(params)] as const
}

export function getApiRnsPubCyclesCycleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.cycles>[0]>,
  options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnsPubCyclesCycleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pub
        .cycles(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.cycles>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPubCyclesCycleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRnsPubCyclesCycleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pub
          .cycles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.cycles>[0]>) {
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
      const { data, error } = await client.api.rns.pub
        .cycles(toValue(params))
        .retry.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.cycles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiRnsPubSubscriptionsQueryOptions(
  options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0],
) {
  return {
    queryKey: getApiRnsPubSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pub.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPubSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnsPubSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pub.subscriptions.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
) {
  return ['api', '/api/rns/pub/subscriptions/{id}', toValue(params)] as const
}

export function getApiRnsPubSubscriptionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnsPubSubscriptionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPubSubscriptionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRnsPubSubscriptionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>) {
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
      const { data, error } = await client.api.rns.pub
        .subscriptions(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>) {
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
        .subscriptions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0]
  >,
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
        .subscriptions(toValue(params))
        .items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0]
  >,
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
        .subscriptions(toValue(params))
        .items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>) {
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
        .subscriptions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
) {
  return [
    'api',
    '/api/rns/pub/subscriptions/{subscriptionId}/conversation-message',
    toValue(params),
  ] as const
}

export function getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pub
        .subscriptions(toValue(params))
        ['conversation-message'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pub.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiRnsPubSubscriptionsSubscriptionIdConversationMessageQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(toValue(params))
          ['conversation-message'].get({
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

export function getApiRnsPvtPlansQueryKey(
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pvt/plans', keyArgs] as const
}

export function getApiRnsPvtPlansQueryOptions(
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0],
) {
  return {
    queryKey: getApiRnsPvtPlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pvt.plans.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPvtPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnsPvtPlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pvt.plans.get({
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

export function getApiRnsPvtPlansIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.plans>[0]>,
) {
  return ['api', '/api/rns/pvt/plans/{id}', toValue(params)] as const
}

export function getApiRnsPvtPlansIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.plans>[0]>,
  options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRnsPvtPlansIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pvt
        .plans(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.plans>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPvtPlansIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRnsPvtPlansIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pvt
          .plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRnsPvtReportsQueryKey() {
  return ['api', '/api/rns/pvt/reports'] as const
}

export function getApiRnsPvtReportsQueryOptions(
  options: Parameters<typeof client.api.rns.pvt.reports.get>[0],
) {
  return {
    queryKey: getApiRnsPvtReportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pvt.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPvtReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.pvt.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnsPvtReportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pvt.reports.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.reports>[0]>) {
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
      const { data, error } = await client.api.rns.pvt
        .reports(toValue(params))
        .documents.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.reports>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0]
  >,
) {
  return [
    'api',
    '/api/rns/pvt/reports/{reportName}/documents/{documentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.reports>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.pvt
        .reports(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.rns.pvt.reports>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiRnsPvtReportsReportNameDocumentsDocumentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.pvt
          .reports(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRnsSettingsQueryKey() {
  return ['api', '/api/rns/settings'] as const
}

export function getApiRnsSettingsQueryOptions(
  options: Parameters<typeof client.api.rns.settings.get>[0],
) {
  return {
    queryKey: getApiRnsSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rns.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRnsSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getApiRnsSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.rns.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRnsSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rns.settings.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rns.settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.rns.settings.post>[0]
            options: Parameters<typeof client.api.rns.settings.post>[1]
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
