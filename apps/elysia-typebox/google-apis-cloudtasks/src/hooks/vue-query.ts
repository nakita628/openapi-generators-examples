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

export function getV2beta3Key() {
  return ['v2beta3'] as const
}

export function getV2beta3NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}', toValue(params), keyArgs] as const
}

export function getV2beta3NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta3NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta3NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta3NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2beta3NameMutationKey() {
  return ['v2beta3', '/v2beta3/{name}', 'DELETE'] as const
}

export function getDeleteV2beta3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2beta3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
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
  const mutationDefaults = getDeleteV2beta3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2beta3NameMutationKey() {
  return ['v2beta3', '/v2beta3/{name}', 'PATCH'] as const
}

export function getPatchV2beta3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2beta3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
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
  const mutationDefaults = getPatchV2beta3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2beta3NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}/locations', toValue(params), keyArgs] as const
}

export function getV2beta3NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta3NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta3(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta3NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta3NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta3NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta3(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta3ParentQueuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/queues', toValue(params), keyArgs] as const
}

export function getV2beta3ParentQueuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta3ParentQueuesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta3(toValue(params))
        .queues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta3ParentQueues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta3ParentQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta3ParentQueuesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta3(toValue(params))
          .queues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2beta3ParentQueuesMutationKey() {
  return ['v2beta3', '/v2beta3/{parent}/queues', 'POST'] as const
}

export function getPostV2beta3ParentQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta3ParentQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(toValue(params)).queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta3ParentQueues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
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
  const mutationDefaults = getPostV2beta3ParentQueuesMutationOptions<TError, TOnMutateResult>(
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

export function getV2beta3ParentTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/tasks', toValue(params), keyArgs] as const
}

export function getV2beta3ParentTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta3ParentTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta3(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta3ParentTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta3ParentTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta3ParentTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta3(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2beta3ParentTasksMutationKey() {
  return ['v2beta3', '/v2beta3/{parent}/tasks', 'POST'] as const
}

export function getPostV2beta3ParentTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta3ParentTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(toValue(params)).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta3ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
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
  const mutationDefaults = getPostV2beta3ParentTasksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
