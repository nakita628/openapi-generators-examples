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

export function getPostV1ShippingTrackersBatchMutationKey() {
  return ['v1', '/v1/shipping/trackers-batch', 'POST'] as const
}

export function getPostV1ShippingTrackersBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShippingTrackersBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping['trackers-batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ShippingTrackersBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
            options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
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
  const mutationDefaults = getPostV1ShippingTrackersBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ShippingTrackersQueryKey(
  options: Parameters<typeof client.v1.shipping.trackers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers', keyArgs] as const
}

export function getV1ShippingTrackersQueryOptions(
  options: Parameters<typeof client.v1.shipping.trackers.get>[0],
) {
  return {
    queryKey: getV1ShippingTrackersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.shipping.trackers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ShippingTrackers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ShippingTrackersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.shipping.trackers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ShippingTrackersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.shipping.trackers.get({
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

export function getPostV1ShippingTrackersMutationKey() {
  return ['v1', '/v1/shipping/trackers', 'POST'] as const
}

export function getPostV1ShippingTrackersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shipping.trackers.post>[0]
      options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShippingTrackersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping.trackers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ShippingTrackers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.shipping.trackers.post>[0]
            options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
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
  const mutationDefaults = getPostV1ShippingTrackersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ShippingTrackersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.shipping.trackers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers/{id}', toValue(params), keyArgs] as const
}

export function getV1ShippingTrackersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.shipping.trackers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ShippingTrackersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.shipping
        .trackers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ShippingTrackersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.shipping.trackers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ShippingTrackersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ShippingTrackersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.shipping
          .trackers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ShippingTrackersIdMutationKey() {
  return ['v1', '/v1/shipping/trackers/{id}', 'PUT'] as const
}

export function getPutV1ShippingTrackersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.shipping.trackers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShippingTrackersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping.trackers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ShippingTrackersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.shipping.trackers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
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
  const mutationDefaults = getPutV1ShippingTrackersIdMutationOptions<TError, TOnMutateResult>(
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
