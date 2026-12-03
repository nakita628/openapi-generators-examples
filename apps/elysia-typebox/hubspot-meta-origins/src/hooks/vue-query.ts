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

export function getMetaKey() {
  return ['meta'] as const
}

export function getMetaNetworkOrigins202609IpRangesQueryKey(
  options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/network-origins/2026-09/ip-ranges', keyArgs] as const
}

export function getMetaNetworkOrigins202609IpRangesQueryOptions(
  options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0],
) {
  return {
    queryKey: getMetaNetworkOrigins202609IpRangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetaNetworkOrigins202609IpRanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetaNetworkOrigins202609IpRangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetaNetworkOrigins202609IpRangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges'].get({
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

export function getMetaNetworkOrigins202609IpRangesSimpleQueryKey(
  options?: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/network-origins/2026-09/ip-ranges/simple', keyArgs] as const
}

export function getMetaNetworkOrigins202609IpRangesSimpleQueryOptions(
  options?: Parameters<
    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
  >[0],
) {
  return {
    queryKey: getMetaNetworkOrigins202609IpRangesSimpleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.meta['network-origins']['2026-09'][
        'ip-ranges'
      ].simple.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetaNetworkOrigins202609IpRangesSimple<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMetaNetworkOrigins202609IpRangesSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['simple']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetaNetworkOrigins202609IpRangesSimpleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.meta['network-origins']['2026-09'][
          'ip-ranges'
        ].simple.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
) {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    toValue(params),
  ] as const
}

export function getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
        ['webhook-subscriptions'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
          ['webhook-subscriptions'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMutationKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}',
    'POST',
  ] as const
}

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
        ['webhook-subscriptions'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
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
                  (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMutationOptions<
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

export function getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMutationKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}',
    'DELETE',
  ] as const
}

export function getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
        ['webhook-subscriptions'](toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >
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
                    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                  >
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getDeleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMutationOptions<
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

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMutationKey() {
  return [
    'meta',
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}/test',
    'POST',
  ] as const
}

export function getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta['network-origins']['2026-09']['ip-ranges']
        ['webhook-subscriptions'](toValue(params))(toValue(params2))
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
      >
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
                    (typeof client.meta)['network-origins']['2026-09']['ip-ranges']['webhook-subscriptions']
                  >
                >['test']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getPostMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMutationOptions<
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
