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

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{subscriptionId}/items/{subscriptionItemId}/usage-records',
    'POST',
  ] as const
}

export function getPostSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .items(toValue(params2))
        ['usage-records'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.subscriptions>['items']
                >['usage-records']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']['post']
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
    getPostSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsMutationOptions<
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

export function getPutSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{subscriptionId}/items/{subscriptionItemId}/usage-records/{usageRecordId}',
    'PUT',
  ] as const
}

export function getPutSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .items(toValue(params2))
        ['usage-records'](toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['items']>['usage-records']
              >['put']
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
    getPutSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdUsageRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return [
    'subscriptions',
    '/subscriptions/{subscriptionId}/usage-records',
    toValue(params),
  ] as const
}

export function getSubscriptionsSubscriptionIdUsageRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['usage-records']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdUsageRecordsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['usage-records'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsSubscriptionIdUsageRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['usage-records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['usage-records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['usage-records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['usage-records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSubscriptionIdUsageRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['usage-records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsSubscriptionIdUsageRecordsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          ['usage-records'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
