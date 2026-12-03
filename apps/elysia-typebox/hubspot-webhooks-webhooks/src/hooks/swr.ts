import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppWebhooksKey() {
  return ['app-webhooks'] as const
}

export function getWebhooksJournalKey() {
  return ['webhooks-journal'] as const
}

export function getGetAppWebhooks202609AppIdSettingsKey(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
) {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', params] as const
}

export function useGetAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppWebhooks202609AppIdSettingsKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', 'PUT'] as const
}

export function usePutAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppWebhooks202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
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
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppWebhooks202609AppIdSettingsKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/settings', 'DELETE'] as const
}

export function useDeleteAppWebhooks202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppWebhooks202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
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
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['settings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .settings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppWebhooks202609AppIdSubscriptionsKey(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
) {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/subscriptions', params] as const
}

export function useGetAppWebhooks202609AppIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSubscriptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppWebhooks202609AppIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSubscriptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppWebhooks202609AppIdSubscriptionsKey() {
  return ['app-webhooks', '/app-webhooks/2026-09/{appId}/subscriptions', 'POST'] as const
}

export function usePostAppWebhooks202609AppIdSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppWebhooks202609AppIdSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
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
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/batch/update',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppWebhooks202609AppIdSubscriptionsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client)['app-webhooks']['2026-09']
              >['subscriptions']['batch']['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['app-webhooks']['2026-09']
              >['subscriptions']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions.batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0],
) {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    params,
    params2,
  ] as const
}

export function useGetAppWebhooks202609AppIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppWebhooks202609AppIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey() {
  return [
    'app-webhooks',
    '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<(typeof client)['app-webhooks']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAppWebhooks202609AppIdSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['app-webhooks']['2026-09']>['subscriptions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-webhooks']
          ['2026-09'](params)
          .subscriptions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609BatchEarliestCountKey(
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournalLocal202609BatchEarliestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchEarliestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .earliest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609BatchEarliestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['earliest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchEarliestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .earliest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609BatchLatestCountKey(
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournalLocal202609BatchLatestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchLatestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .latest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609BatchLatestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['latest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchLatestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09'].batch
          .latest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksJournalJournalLocal202609BatchReadKey() {
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/batch/read', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksJournalJournalLocal202609BatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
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
              (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal']['journal-local'][
          '2026-09'
        ].batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609BatchOffsetNextCountKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
  >[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournalLocal202609BatchOffsetNextCount<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchOffsetNextCountKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .batch(params)
          .next(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609BatchOffsetNextCount<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['batch']>['next']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609BatchOffsetNextCountKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .batch(params)
          .next(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609EarliestKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/earliest', keyArgs] as const
}

export function useGetWebhooksJournalJournalLocal202609Earliest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609EarliestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal']['journal-local']['2026-09'].earliest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609Earliest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609EarliestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['earliest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal']['journal-local']['2026-09'].earliest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609LatestKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal-local/2026-09/latest', keyArgs] as const
}

export function useGetWebhooksJournalJournalLocal202609Latest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609LatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal']['journal-local']['2026-09'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609Latest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609LatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal-local']['2026-09']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal']['journal-local']['2026-09'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609OffsetOffsetNextKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournalLocal202609OffsetOffsetNext<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
      >['next']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609OffsetOffsetNextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .offset(params)
          .next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609OffsetOffsetNext<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal-local']['2026-09']['offset']
      >['next']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609OffsetOffsetNextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .offset(params)
          .next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournalLocal202609StatusStatusIdKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0],
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/journal-local/2026-09/status/{statusId}',
    params,
  ] as const
}

export function useGetWebhooksJournalJournalLocal202609StatusStatusId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609StatusStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournalLocal202609StatusStatusId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal-local']['2026-09']['status']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournalLocal202609StatusStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal']['journal-local']['2026-09']
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609BatchEarliestCountKey(
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
  >[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournal202609BatchEarliestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchEarliestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .earliest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609BatchEarliestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['earliest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchEarliestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .earliest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609BatchLatestCountKey(
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
  >[0],
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/batch/latest/{count}',
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournal202609BatchLatestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchLatestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .latest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609BatchLatestCount<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['latest']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchLatestCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch
          .latest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksJournalJournal202609BatchReadKey() {
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/batch/read', 'POST'] as const
}

export function usePostWebhooksJournalJournal202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksJournalJournal202609BatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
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
              (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['journal']['2026-09']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09'].batch.read.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609BatchOffsetNextCountKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
  >[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournal202609BatchOffsetNextCount<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchOffsetNextCountKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .batch(params)
          .next(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609BatchOffsetNextCount<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609BatchOffsetNextCountKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['batch']>['next']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .batch(params)
          .next(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609EarliestKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/earliest', keyArgs] as const
}

export function useGetWebhooksJournalJournal202609Earliest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609EarliestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].journal['2026-09'].earliest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609Earliest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609EarliestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['earliest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].journal['2026-09'].earliest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609LatestKey(
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks-journal', '/webhooks-journal/journal/2026-09/latest', keyArgs] as const
}

export function useGetWebhooksJournalJournal202609Latest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609LatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].journal['2026-09'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609Latest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609LatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].journal['2026-09'].latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609OffsetOffsetNextKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/offset/{offset}/next',
    params,
    keyArgs,
  ] as const
}

export function useGetWebhooksJournalJournal202609OffsetOffsetNext<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609OffsetOffsetNextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .offset(params)
          .next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609OffsetOffsetNext<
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
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['offset']>['next']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609OffsetOffsetNextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .offset(params)
          .next.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalJournal202609StatusStatusIdKey(
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0],
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/journal/2026-09/status/{statusId}',
    params,
  ] as const
}

export function useGetWebhooksJournalJournal202609StatusStatusId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609StatusStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalJournal202609StatusStatusId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalJournal202609StatusStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['journal']['2026-09']['status']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].journal['2026-09']
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksJournalSnapshots202609CrmKey() {
  return ['webhooks-journal', '/webhooks-journal/snapshots/2026-09/crm', 'POST'] as const
}

export function usePostWebhooksJournalSnapshots202609Crm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksJournalSnapshots202609CrmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
        >[0]
        options?: Parameters<
          (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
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
              (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['snapshots']['2026-09']['crm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].snapshots['2026-09'].crm.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalSubscriptions202609Key() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09'] as const
}

export function useGetWebhooksJournalSubscriptions202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].subscriptions['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalSubscriptions202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].subscriptions['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksJournalSubscriptions202609Key() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09', 'POST'] as const
}

export function usePostWebhooksJournalSubscriptions202609<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksJournalSubscriptions202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']>[0]
        options?: Parameters<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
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
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksJournalSubscriptions202609FiltersKey() {
  return ['webhooks-journal', '/webhooks-journal/subscriptions/2026-09/filters', 'POST'] as const
}

export function usePostWebhooksJournalSubscriptions202609Filters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
      >[0]
      options?: Parameters<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksJournalSubscriptions202609FiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
        >[0]
        options?: Parameters<
          (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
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
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
            >[0]
            options?: Parameters<
              (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].subscriptions[
          '2026-09'
        ].filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdKey(
  params: Parameters<
    (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
  >[0],
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
    params,
  ] as const
}

export function useGetWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].filters
          .subscription(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId<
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
  params: Parameters<
    (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']['subscription']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'].filters
          .subscription(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJournalSubscriptions202609FiltersFilterIdKey(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0],
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    params,
  ] as const
}

export function useGetWebhooksJournalSubscriptions202609FiltersFilterId<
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
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609FiltersFilterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
          .filters(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalSubscriptions202609FiltersFilterId<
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
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609FiltersFilterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
          .filters(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksJournalSubscriptions202609FiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['filters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
          .filters(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksJournalSubscriptions202609PortalsPortalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['webhooks-journal']['subscriptions']['2026-09']['portals']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09']
          .portals(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksJournalSubscriptions202609SubscriptionIdKey(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0],
) {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    params,
  ] as const
}

export function useGetWebhooksJournalSubscriptions202609SubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609SubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].subscriptions['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJournalSubscriptions202609SubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJournalSubscriptions202609SubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['webhooks-journal'].subscriptions['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebhooksJournalSubscriptions202609SubscriptionIdKey() {
  return [
    'webhooks-journal',
    '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksJournalSubscriptions202609SubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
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
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['webhooks-journal']['subscriptions']['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['webhooks-journal'].subscriptions['2026-09'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
