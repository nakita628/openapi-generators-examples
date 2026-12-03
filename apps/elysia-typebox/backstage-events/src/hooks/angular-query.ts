import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostBusV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.bus.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bus.v1.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bus.v1.events.post>[0]
          options?: Parameters<typeof client.bus.v1.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBusV1EventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.bus.v1.subscriptions>[0]) {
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
      const { data, error } = await client.bus.v1.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBusV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBusV1SubscriptionsSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBusV1SubscriptionsSubscriptionIdEventsQueryKey(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
) {
  return ['bus', '/bus/v1/subscriptions/{subscriptionId}/events', params] as const
}

export function getBusV1SubscriptionsSubscriptionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusV1SubscriptionsSubscriptionIdEventsQueryKey>
  >({
    queryKey: getBusV1SubscriptionsSubscriptionIdEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bus.v1
        .subscriptions(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBusV1SubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusV1SubscriptionsSubscriptionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBusV1SubscriptionsSubscriptionIdEventsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}
