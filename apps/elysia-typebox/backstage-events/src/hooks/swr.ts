import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBusKey() {
  return ['bus'] as const
}

export function getPostBusV1EventsKey() {
  return ['bus', '/bus/v1/events', 'POST'] as const
}

export function usePostBusV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.bus.v1.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bus.v1.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bus.v1.events.post>[0]
      options?: Parameters<typeof client.bus.v1.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusV1EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bus.v1.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bus.v1.events.post>[0]
        options?: Parameters<typeof client.bus.v1.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bus.v1.events.post>[0]
            options?: Parameters<typeof client.bus.v1.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bus.v1.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBusV1SubscriptionsSubscriptionIdKey() {
  return ['bus', '/bus/v1/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function usePutBusV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBusV1SubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bus.v1.subscriptions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusV1SubscriptionsSubscriptionIdEventsKey(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
) {
  return ['bus', '/bus/v1/subscriptions/{subscriptionId}/events', params] as const
}

export function useGetBusV1SubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusV1SubscriptionsSubscriptionIdEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bus.v1.subscriptions(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusV1SubscriptionsSubscriptionIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bus.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusV1SubscriptionsSubscriptionIdEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bus.v1.subscriptions>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bus.v1.subscriptions(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
