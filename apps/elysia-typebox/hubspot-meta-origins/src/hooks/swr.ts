import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMetaKey() {
  return ['meta'] as const
}

export function getGetMetaNetworkOrigins202609IpRangesKey(
  options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/network-origins/2026-09/ip-ranges', keyArgs] as const
}

export function useGetMetaNetworkOrigins202609IpRanges<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.meta['network-origins']['2026-09']['ip-ranges'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaNetworkOrigins202609IpRanges<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.meta['network-origins']['2026-09']['ip-ranges'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetaNetworkOrigins202609IpRangesSimpleKey(
  options?: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/network-origins/2026-09/ip-ranges/simple', keyArgs] as const
}

export function useGetMetaNetworkOrigins202609IpRangesSimple<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesSimpleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.meta['network-origins']['2026-09']['ip-ranges'].simple.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaNetworkOrigins202609IpRangesSimple<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesSimpleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.meta['network-origins']['2026-09']['ip-ranges'].simple.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdKey(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
) {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    params,
  ] as const
}

export function useGetMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    'POST',
  ] as const
}

export function usePostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}',
    'DELETE',
  ] as const
}

export function useDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}/test',
    'POST',
  ] as const
}

export function usePostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
          >
        >['test']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >
            >['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['test']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
              >
            >['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
            >
          >['test']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                >
              >['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                >
              >['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](params)(params2)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
