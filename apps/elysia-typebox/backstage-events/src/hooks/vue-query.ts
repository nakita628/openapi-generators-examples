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

export function getBusKey() {
  return ['bus'] as const
}

export function getPostBusV1EventsMutationKey() {
  return ['bus', '/bus/v1/events', 'POST'] as const
}

export function getPostBusV1EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bus.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bus.v1.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bus.v1.events.post>[0]
      options?: Parameters<typeof client.bus.v1.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusV1EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bus.v1.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.bus.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bus.v1.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bus.v1.events.post>[0]
            options?: Parameters<typeof client.bus.v1.events.post>[1]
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
  const mutationDefaults = getPostBusV1EventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBusV1SubscriptionsSubscriptionIdMutationKey() {
  return ['bus', '/bus/v1/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function getPutBusV1SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bus.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBusV1SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bus.v1.subscriptions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBusV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bus.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[1]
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
  const mutationDefaults = getPutBusV1SubscriptionsSubscriptionIdMutationOptions<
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

export function getBusV1SubscriptionsSubscriptionIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bus.v1.subscriptions>[0]>,
) {
  return ['bus', '/bus/v1/subscriptions/{subscriptionId}/events', toValue(params)] as const
}

export function getBusV1SubscriptionsSubscriptionIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bus.v1.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusV1SubscriptionsSubscriptionIdEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bus.v1
        .subscriptions(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBusV1SubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bus.v1.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusV1SubscriptionsSubscriptionIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBusV1SubscriptionsSubscriptionIdEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bus.v1
          .subscriptions(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
