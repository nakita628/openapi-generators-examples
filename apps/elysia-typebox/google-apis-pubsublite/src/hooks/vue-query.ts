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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AdminNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
) {
  return ['v1', '/v1/admin/{name}', toValue(params)] as const
}

export function getV1AdminNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AdminNameMutationKey() {
  return ['v1', '/v1/admin/{name}', 'DELETE'] as const
}

export function getDeleteV1AdminNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AdminNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AdminNameMutationKey() {
  return ['v1', '/v1/admin/{name}', 'PATCH'] as const
}

export function getPatchV1AdminNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.admin>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin>['patch']>[1]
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
  const mutationDefaults = getPatchV1AdminNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminNameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/operations', toValue(params), keyArgs] as const
}

export function getV1AdminNameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminNameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminNameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminNameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AdminNamePartitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
) {
  return ['v1', '/v1/admin/{name}/partitions', toValue(params)] as const
}

export function getV1AdminNamePartitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['partitions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminNamePartitionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminNamePartitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminNamePartitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['partitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminNamePartitionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .partitions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AdminNameSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/subscriptions', toValue(params), keyArgs] as const
}

export function getV1AdminNameSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminNameSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminNameSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminNameSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminNameSubscriptionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AdminNameTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/topics', toValue(params), keyArgs] as const
}

export function getV1AdminNameTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminNameTopicsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminNameTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminNameTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminNameTopicsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AdminParentReservationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/reservations', toValue(params), keyArgs] as const
}

export function getV1AdminParentReservationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminParentReservationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .reservations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminParentReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminParentReservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminParentReservationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .reservations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AdminParentReservationsMutationKey() {
  return ['v1', '/v1/admin/{parent}/reservations', 'POST'] as const
}

export function getPostV1AdminParentReservationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentReservations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[1]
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
  const mutationDefaults = getPostV1AdminParentReservationsMutationOptions<TError, TOnMutateResult>(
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

export function getV1AdminParentSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/subscriptions', toValue(params), keyArgs] as const
}

export function getV1AdminParentSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminParentSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminParentSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminParentSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminParentSubscriptionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AdminParentSubscriptionsMutationKey() {
  return ['v1', '/v1/admin/{parent}/subscriptions', 'POST'] as const
}

export function getPostV1AdminParentSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[1]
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
  const mutationDefaults = getPostV1AdminParentSubscriptionsMutationOptions<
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

export function getV1AdminParentTopicsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/topics', toValue(params), keyArgs] as const
}

export function getV1AdminParentTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AdminParentTopicsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .admin(toValue(params))
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AdminParentTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AdminParentTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AdminParentTopicsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .admin(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AdminParentTopicsMutationKey() {
  return ['v1', '/v1/admin/{parent}/topics', 'POST'] as const
}

export function getPostV1AdminParentTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(toValue(params)).topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.admin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[1]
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
  const mutationDefaults = getPostV1AdminParentTopicsMutationOptions<TError, TOnMutateResult>(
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

export function getV1CursorParentCursorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cursor>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cursor/{parent}/cursors', toValue(params), keyArgs] as const
}

export function getV1CursorParentCursorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cursor>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CursorParentCursorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cursor(toValue(params))
        .cursors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CursorParentCursors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cursor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CursorParentCursorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CursorParentCursorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cursor(toValue(params))
          .cursors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
