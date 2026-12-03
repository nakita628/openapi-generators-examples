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

export function getAppWebhooksKey() {
  return ['app-webhooks'] as const
}

export function getWebhooksJournalKey() {
  return ['webhooks-journal'] as const
}

export function getAppWebhooks202609AppIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
) {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', toValue(params)] as const
}

export function getAppWebhooks202609AppIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppWebhooks202609AppIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppWebhooks202609AppIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppWebhooks202609AppIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppWebhooks202609AppIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAppWebhooks202609AppIdSettingsMutationKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', 'PUT'] as const
}

export function getPutAppWebhooks202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppWebhooks202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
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
  const mutationDefaults = getPutAppWebhooks202609AppIdSettingsMutationOptions<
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

export function getDeleteAppWebhooks202609AppIdSettingsMutationKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', 'DELETE'] as const
}

export function getDeleteAppWebhooks202609AppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppWebhooks202609AppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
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
  const mutationDefaults = getDeleteAppWebhooks202609AppIdSettingsMutationOptions<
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

export function getAppWebhooks202609AppIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
) {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/subscriptions', toValue(params)] as const
}

export function getAppWebhooks202609AppIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppWebhooks202609AppIdSubscriptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppWebhooks202609AppIdSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppWebhooks202609AppIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppWebhooks202609AppIdSubscriptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppWebhooks202609AppIdSubscriptionsMutationKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/subscriptions', 'POST'] as const
}

export function getPostAppWebhooks202609AppIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppWebhooks202609AppIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppWebhooks202609AppIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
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
  const mutationDefaults = getPostAppWebhooks202609AppIdSubscriptionsMutationOptions<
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

export function getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateMutationKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/batch/update',
    'POST',
  ] as const
}

export function getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['app-webhooks']['2026-09']
        >['subscriptions']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['app-webhooks']['2026-09']
          >['subscriptions']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['app-webhooks']['2026-09']
        >['subscriptions']['batch']['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['app-webhooks']['2026-09']
        >['subscriptions']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions.batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppWebhooks202609AppIdSubscriptionsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['app-webhooks']['2026-09']
        >['subscriptions']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['app-webhooks']['2026-09']
                >['subscriptions']['batch']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['app-webhooks']['2026-09']
              >['subscriptions']['batch']['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['app-webhooks']['2026-09']
              >['subscriptions']['batch']['update']['post']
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
  const mutationDefaults = getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateMutationOptions<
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

export function getAppWebhooks202609AppIdSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
) {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppWebhooks202609AppIdSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppWebhooks202609AppIdSubscriptionsSubscriptionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppWebhooks202609AppIdSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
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
                  ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppWebhooks202609AppIdSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppWebhooks202609AppIdSubscriptionsSubscriptionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](toValue(params))
          .subscriptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    'DELETE',
  ] as const
}

export function getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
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
    getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    'PATCH',
  ] as const
}

export function getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-webhooks']
        ['2026-09'](toValue(params))
        .subscriptions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppWebhooks202609AppIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['app-webhooks']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['patch']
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
  const mutationDefaults = getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getWebhooksJournalJournalLocal202609BatchEarliestCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/batch/earliest/{count}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournalLocal202609BatchEarliestCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournalLocal202609BatchEarliestCountQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
        .earliest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609BatchEarliestCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609BatchEarliestCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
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
        getWebhooksJournalJournalLocal202609BatchEarliestCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .earliest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournalLocal202609BatchLatestCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/batch/latest/{count}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournalLocal202609BatchLatestCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournalLocal202609BatchLatestCountQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
        .latest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609BatchLatestCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609BatchLatestCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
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
        getWebhooksJournalJournalLocal202609BatchLatestCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .latest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebhooksJournalJournalLocal202609BatchReadMutationKey() {
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/batch/read', 'POST'] as const
}

export function getPostWebhooksJournalJournalLocal202609BatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksJournalJournalLocal202609BatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal']['journal-local'][
        '2026-09'
      ].batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksJournalJournalLocal202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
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
  const mutationDefaults = getPostWebhooksJournalJournalLocal202609BatchReadMutationOptions<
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

export function getWebhooksJournalJournalLocal202609BatchOffsetNextCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournalLocal202609BatchOffsetNextCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournalLocal202609BatchOffsetNextCountQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
        .batch(toValue(params))
        .next(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609BatchOffsetNextCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']
          >['next']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']
          >['next']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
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
                  ReturnType<
                    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']
                  >['next']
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
                  ReturnType<
                    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']
                  >['next']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609BatchOffsetNextCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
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
        getWebhooksJournalJournalLocal202609BatchOffsetNextCountQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .batch(toValue(params))
          .next(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournalLocal202609EarliestQueryKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/earliest', keyArgs] as const
}

export function getWebhooksJournalJournalLocal202609EarliestQueryOptions(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
  >[0],
) {
  return {
    queryKey: getWebhooksJournalJournalLocal202609EarliestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local'][
        '2026-09'
      ].earliest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609Earliest<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']>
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
                (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609EarliestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJournalJournalLocal202609EarliestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local'][
          '2026-09'
        ].earliest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournalLocal202609LatestQueryKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/latest', keyArgs] as const
}

export function getWebhooksJournalJournalLocal202609LatestQueryOptions(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
  >[0],
) {
  return {
    queryKey: getWebhooksJournalJournalLocal202609LatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local'][
        '2026-09'
      ].latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609Latest<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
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
                (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609LatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJournalJournalLocal202609LatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local'][
          '2026-09'
        ].latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournalLocal202609OffsetOffsetNextQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
    >['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/offset/{offset}/next',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournalLocal202609OffsetOffsetNextQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
    >['next']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournalLocal202609OffsetOffsetNextQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
        .offset(toValue(params))
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609OffsetOffsetNext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
        >['next']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
        >['next']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
                >['next']['get']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
                >['next']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609OffsetOffsetNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
      >['next']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebhooksJournalJournalLocal202609OffsetOffsetNextQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .offset(toValue(params))
          .next.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournalLocal202609StatusStatusIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0]
  >,
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/status/{statusId}',
    toValue(params),
  ] as const
}

export function getWebhooksJournalJournalLocal202609StatusStatusIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWebhooksJournalJournalLocal202609StatusStatusIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournalLocal202609StatusStatusId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['status']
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
                  (typeof client)['webhooks-journal']['journal-local']['2026-09']['status']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournalLocal202609StatusStatusIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksJournalJournalLocal202609StatusStatusIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournal202609BatchEarliestCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/batch/earliest/{count}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournal202609BatchEarliestCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournal202609BatchEarliestCountQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
        .earliest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609BatchEarliestCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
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
                  (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609BatchEarliestCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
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
        getWebhooksJournalJournal202609BatchEarliestCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .earliest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournal202609BatchLatestCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/batch/latest/{count}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournal202609BatchLatestCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournal202609BatchLatestCountQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
        .latest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609BatchLatestCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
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
                  (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609BatchLatestCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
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
        getWebhooksJournalJournal202609BatchLatestCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .latest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebhooksJournalJournal202609BatchReadMutationKey() {
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/batch/read', 'POST'] as const
}

export function getPostWebhooksJournalJournal202609BatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksJournalJournal202609BatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksJournalJournal202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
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
  const mutationDefaults = getPostWebhooksJournalJournal202609BatchReadMutationOptions<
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

export function getWebhooksJournalJournal202609BatchOffsetNextCountQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournal202609BatchOffsetNextCountQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournal202609BatchOffsetNextCountQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09']
        .batch(toValue(params))
        .next(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609BatchOffsetNextCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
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
                  ReturnType<
                    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']
                  >['next']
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
                  ReturnType<
                    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']
                  >['next']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609BatchOffsetNextCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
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
        getWebhooksJournalJournal202609BatchOffsetNextCountQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .batch(toValue(params))
          .next(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournal202609EarliestQueryKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/earliest', keyArgs] as const
}

export function getWebhooksJournalJournal202609EarliestQueryOptions(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
  >[0],
) {
  return {
    queryKey: getWebhooksJournalJournal202609EarliestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09'].earliest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609Earliest<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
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
                (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609EarliestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJournalJournal202609EarliestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].earliest.get({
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

export function getWebhooksJournalJournal202609LatestQueryKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/latest', keyArgs] as const
}

export function getWebhooksJournalJournal202609LatestQueryOptions(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
  >[0],
) {
  return {
    queryKey: getWebhooksJournalJournal202609LatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09'].latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609Latest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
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
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609LatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJournalJournal202609LatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].latest.get({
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

export function getWebhooksJournalJournal202609OffsetOffsetNextQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/offset/{offset}/next',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWebhooksJournalJournal202609OffsetOffsetNextQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalJournal202609OffsetOffsetNextQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09']
        .offset(toValue(params))
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609OffsetOffsetNext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['offset']
        >['next']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['offset']
        >['next']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal']['2026-09']['offset']
                >['next']['get']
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
                  (typeof client)['webhooks-journal']['journal']['2026-09']['offset']
                >['next']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609OffsetOffsetNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebhooksJournalJournal202609OffsetOffsetNextQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .offset(toValue(params))
          .next.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalJournal202609StatusStatusIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0]
  >,
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/status/{statusId}',
    toValue(params),
  ] as const
}

export function getWebhooksJournalJournal202609StatusStatusIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWebhooksJournalJournal202609StatusStatusIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].journal['2026-09']
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalJournal202609StatusStatusId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['journal']['2026-09']['status']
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
                  (typeof client)['webhooks-journal']['journal']['2026-09']['status']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalJournal202609StatusStatusIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksJournalJournal202609StatusStatusIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWebhooksJournalSnapshots202609CrmMutationKey() {
  return ['webhooks-journal', '/webhooks-journal/snapshots/2026-09/crm', 'POST'] as const
}

export function getPostWebhooksJournalSnapshots202609CrmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksJournalSnapshots202609CrmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].snapshots['2026-09'].crm.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksJournalSnapshots202609Crm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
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
  const mutationDefaults = getPostWebhooksJournalSnapshots202609CrmMutationOptions<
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

export function getWebhooksJournalSubscriptions202609QueryKey() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09'] as const
}

export function getWebhooksJournalSubscriptions202609QueryOptions(
  options?: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>[0],
) {
  return {
    queryKey: getWebhooksJournalSubscriptions202609QueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalSubscriptions202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>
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
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalSubscriptions202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksJournalSubscriptions202609QueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].get({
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

export function getPostWebhooksJournalSubscriptions202609MutationKey() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09', 'POST'] as const
}

export function getPostWebhooksJournalSubscriptions202609MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksJournalSubscriptions202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksJournalSubscriptions202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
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
  const mutationDefaults = getPostWebhooksJournalSubscriptions202609MutationOptions<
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

export function getPostWebhooksJournalSubscriptions202609FiltersMutationKey() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09/filters', 'POST'] as const
}

export function getPostWebhooksJournalSubscriptions202609FiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksJournalSubscriptions202609FiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].subscriptions[
        '2026-09'
      ].filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksJournalSubscriptions202609Filters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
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
  const mutationDefaults = getPostWebhooksJournalSubscriptions202609FiltersMutationOptions<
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

export function getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
    >[0]
  >,
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
    toValue(params),
  ] as const
}

export function getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].filters
        .subscription(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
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
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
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
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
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
        getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].filters
          .subscription(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhooksJournalSubscriptions202609FiltersFilterIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0]
  >,
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    toValue(params),
  ] as const
}

export function getWebhooksJournalSubscriptions202609FiltersFilterIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWebhooksJournalSubscriptions202609FiltersFilterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
        .filters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalSubscriptions202609FiltersFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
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
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalSubscriptions202609FiltersFilterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebhooksJournalSubscriptions202609FiltersFilterIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
          .filters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdMutationKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    'DELETE',
  ] as const
}

export function getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
        .filters(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksJournalSubscriptions202609FiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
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
    getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdMutationOptions<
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

export function getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdMutationKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
    'DELETE',
  ] as const
}

export function getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
        .portals(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksJournalSubscriptions202609PortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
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
    getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdMutationOptions<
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

export function getWebhooksJournalSubscriptions202609SubscriptionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0]
  >,
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    toValue(params),
  ] as const
}

export function getWebhooksJournalSubscriptions202609SubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWebhooksJournalSubscriptions202609SubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksJournalSubscriptions202609SubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksJournalSubscriptions202609SubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksJournalSubscriptions202609SubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWebhooksJournalSubscriptions202609SubscriptionIdMutationKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    'DELETE',
  ] as const
}

export function getDeleteWebhooksJournalSubscriptions202609SubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksJournalSubscriptions202609SubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksJournalSubscriptions202609SubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['webhooks-journal']['subscriptions']['2026-09']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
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
  const mutationDefaults = getDeleteWebhooksJournalSubscriptions202609SubscriptionIdMutationOptions<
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
